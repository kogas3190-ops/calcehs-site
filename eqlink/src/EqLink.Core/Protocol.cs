namespace EqLink.Core;

/// <summary>챔버 상태. 상태 머신의 노드.</summary>
public enum ChamberState { Idle, Pumping, Ready, Processing, Alarm }

/// <summary>
/// 줄바꿈('\n') 단위 텍스트 프로토콜.
///  Host -> Equip : PING | CMD PUMP|START|STOP|RESET | SIM DROP|STALL &lt;ms&gt;|GARBAGE
///  Equip -> Host : PONG | ACK &lt;cmd&gt; | NAK &lt;cmd&gt; &lt;reason&gt; | TEL &lt;seq&gt; &lt;state&gt; &lt;pressure&gt; &lt;temp&gt; &lt;rf&gt; | ALM &lt;code&gt; &lt;text&gt;
/// TEL 의 seq 는 장비가 100ms 마다 1씩 올리는 번호 -> 호스트가 빠진 번호로 "데이터 누락률"을 계산한다.
/// </summary>
public static class Protocol
{
    public const string Ping = "PING";
    public const string Pong = "PONG";

    public static string Tel(Telemetry t) =>
        FormattableString.Invariant($"TEL {t.Seq} {t.State} {t.PressureMTorr:F1} {t.TempC:F1} {t.RfWatt:F0}");

    public static bool TryParseTel(string line, out Telemetry tel)
    {
        tel = default!;
        var p = line.Split(' ');
        if (p.Length != 6 || p[0] != "TEL") return false;
        if (!long.TryParse(p[1], out var seq)) return false;
        if (!Enum.TryParse<ChamberState>(p[2], out var st)) return false;
        var ci = System.Globalization.CultureInfo.InvariantCulture;
        if (!double.TryParse(p[3], ci, out var pr) || !double.TryParse(p[4], ci, out var tc) ||
            !double.TryParse(p[5], ci, out var rf)) return false;
        tel = new Telemetry(seq, st, pr, tc, rf);
        return true;
    }
}

public sealed record Telemetry(long Seq, ChamberState State, double PressureMTorr, double TempC, double RfWatt);
