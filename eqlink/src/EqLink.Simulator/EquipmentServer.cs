using System.Net;
using System.Net.Sockets;
using System.Text;
using EqLink.Core;

namespace EqLink.Simulator;

/// <summary>가상 장비(TCP 서버). 클라이언트별로 텔레메트리를 10Hz 로 보낸다. SIM 명령으로 장애를 주입한다.</summary>
public sealed class EquipmentServer : IAsyncDisposable
{
    readonly TcpListener _listener;
    readonly Chamber _chamber = new();
    readonly CancellationTokenSource _cts = new();
    readonly List<Task> _tasks = new();
    long _seq;
    volatile int _stallUntilTick; // Environment.TickCount 기준
    public int Port => ((IPEndPoint)_listener.LocalEndpoint).Port;
    public Chamber Chamber => _chamber;

    public EquipmentServer(int port = 0) { _listener = new TcpListener(IPAddress.Loopback, port); }

    public void Start()
    {
        _listener.Start();
        _tasks.Add(Task.Run(AcceptLoop));
        _tasks.Add(Task.Run(PhysicsLoop));
    }

    async Task PhysicsLoop()
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(100));
        while (await timer.WaitForNextTickAsync(_cts.Token).ConfigureAwait(false))
        { lock (_chamber) { _chamber.Tick(); Interlocked.Increment(ref _seq); } }
    }

    async Task AcceptLoop()
    {
        try
        {
            while (!_cts.IsCancellationRequested)
            {
                var c = await _listener.AcceptTcpClientAsync(_cts.Token).ConfigureAwait(false);
                c.NoDelay = true;
                _tasks.Add(Task.Run(() => Serve(c)));
            }
        }
        catch (OperationCanceledException) { }
    }

    async Task Serve(TcpClient client)
    {
        using var _ = client;
        var stream = client.GetStream();
        var writeLock = new SemaphoreSlim(1, 1);
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(_cts.Token);

        async Task Send(string line)
        {
            await writeLock.WaitAsync(linked.Token).ConfigureAwait(false);
            try { await stream.WriteAsync(Encoding.ASCII.GetBytes(line + "\n"), linked.Token).ConfigureAwait(false); }
            finally { writeLock.Release(); }
        }

        var telemetry = Task.Run(async () =>
        {
            long last = -1;
            using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(100));
            try
            {
                while (await timer.WaitForNextTickAsync(linked.Token).ConfigureAwait(false))
                {
                    if (Environment.TickCount < _stallUntilTick) continue;   // STALL: 말없이 멈춘 장비
                    Telemetry t;
                    lock (_chamber)
                        t = new Telemetry(Interlocked.Read(ref _seq), _chamber.State, _chamber.PressureMTorr, _chamber.TempC, _chamber.RfWatt);
                    if (t.Seq == last) continue; last = t.Seq;
                    await Send(Protocol.Tel(t)).ConfigureAwait(false);
                }
            }
            catch { }
        });

        try
        {
            using var reader = new StreamReader(stream, Encoding.ASCII);
            string? line;
            while ((line = await reader.ReadLineAsync(linked.Token).ConfigureAwait(false)) != null)
            {
                var p = line.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
                if (p.Length == 0) continue;
                switch (p[0])
                {
                    case "PING": if (Environment.TickCount >= _stallUntilTick) await Send(Protocol.Pong); break;
                    case "CMD" when p.Length == 2:
                        (bool ok, string reason) r; string? alarm = null;
                        lock (_chamber) { r = _chamber.Command(p[1]); }
                        await Send(r.ok ? $"ACK {p[1]}" : $"NAK {p[1]} {r.reason}");
                        lock (_chamber) { if (_chamber.State == ChamberState.Alarm) alarm = _chamber.AlarmText; }
                        if (alarm != null) await Send($"ALM 1001 {alarm}");
                        break;
                    case "SIM" when p.Length >= 2 && p[1] == "DROP": client.Client.Close(); return;      // 연결 강제 종료
                    case "SIM" when p.Length >= 3 && p[1] == "STALL" && int.TryParse(p[2], out var ms):
                        _stallUntilTick = Environment.TickCount + ms; break;                              // 텔레메트리/응답 정지
                    case "SIM" when p.Length >= 2 && p[1] == "GARBAGE": await Send("@@#$%^&*"); break;    // 깨진 데이터
                    case "SIM" when p.Length >= 2 && p[1] == "OVERTEMP": lock (_chamber) _chamber.Fault("OVER_TEMP"); break;
                    default: await Send($"NAK {p[0]} BAD_FORMAT"); break;
                }
            }
        }
        catch { }
        finally { linked.Cancel(); await telemetry.ConfigureAwait(false); }
    }

    public async ValueTask DisposeAsync()
    {
        _cts.Cancel(); _listener.Stop();
        try { await Task.WhenAll(_tasks).WaitAsync(TimeSpan.FromSeconds(2)); } catch { }
    }
}
