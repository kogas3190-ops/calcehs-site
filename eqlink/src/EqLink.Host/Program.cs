using EqLink.Host;

var host = args.Length > 0 ? args[0] : "127.0.0.1";
var port = args.Length > 1 ? int.Parse(args[1]) : 9000;
var client = new HostClientV0();
using var cts = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) => { e.Cancel = true; cts.Cancel(); };

var worker = new Thread(() => client.Run(host, port, cts.Token)) { IsBackground = true };
worker.Start();
while (!cts.IsCancellationRequested)
{
    var t = client.Last;
    Console.WriteLine(t is null ? "대기 중..." :
        $"[v0] #{t.Seq} {t.State,-10} P={t.PressureMTorr,9:F1}mTorr T={t.TempC,5:F1}C RF={t.RfWatt:F0}W  (수신 {client.Received})");
    Thread.Sleep(500);
}
