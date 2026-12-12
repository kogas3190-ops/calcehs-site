using System.Net.Sockets;
using EqLink.Core;

namespace EqLink.Host;

/// <summary>
/// [v0 - 의도적으로 취약한 기준선(baseline)]
/// 동작은 하지만 아래 문제가 있다. 이 문제들을 하나씩 고쳐 v1(HostClient)을 만드는 것이 프로젝트다.
///  P1. 타임아웃이 없다  -> 장비가 말없이 멈추면(SIM STALL) 영원히 "정상"으로 표시
///  P2. 재연결이 없다    -> 연결이 끊기면(SIM DROP) 그대로 종료
///  P3. 예외 처리가 없다 -> 깨진 데이터(SIM GARBAGE)에 프로그램이 죽을 수 있음
///  P4. 이력이 없다      -> 오류/알람이 어디에도 남지 않음
///  P5. 통신 단절 시 "마지막 값"을 계속 보여줌 (안전 상태 전환 없음)
/// </summary>
public sealed class HostClientV0
{
    public Telemetry? Last { get; private set; }
    public long Received { get; private set; }

    public void Run(string host, int port, CancellationToken ct)
    {
        using var c = new TcpClient(host, port);            // 동기 연결
        using var r = new StreamReader(c.GetStream());
        string? line;
        while (!ct.IsCancellationRequested && (line = r.ReadLine()) != null)   // 블로킹 읽기, 타임아웃 없음
        {
            if (Protocol.TryParseTel(line, out var t)) { Last = t; Received++; }
            // 그 외 줄(PONG/ACK/ALM/쓰레기)은 무시 -> 이력 없음
        }
    }
}
