using EqLink.Core;

namespace EqLink.Simulator;

/// <summary>가상 식각 챔버. 100ms 마다 Tick() 호출. 상태 머신 + 간단한 물리 모델.</summary>
public sealed class Chamber
{
    public ChamberState State { get; private set; } = ChamberState.Idle;
    public double PressureMTorr { get; private set; } = 760_000; // 대기압
    public double TempC { get; private set; } = 25;
    public double RfWatt { get; private set; }
    public string? AlarmText { get; private set; }
    int _stateTicks;

    public const double OverTempC = 120;

    public (bool ok, string reason) Command(string cmd)
    {
        switch (cmd, State)
        {
            case ("PUMP", ChamberState.Idle): Go(ChamberState.Pumping); return (true, "");
            case ("START", ChamberState.Ready): Go(ChamberState.Processing); return (true, "");
            case ("STOP", ChamberState.Processing or ChamberState.Pumping):
                Go(State == ChamberState.Processing ? ChamberState.Ready : ChamberState.Idle); return (true, "");
            case ("RESET", ChamberState.Alarm): AlarmText = null; Go(ChamberState.Idle); return (true, "");
            case ("PUMP" or "START" or "STOP" or "RESET", _): return (false, $"INVALID_IN_{State}".ToUpperInvariant());
            default: return (false, "UNKNOWN_CMD");
        }
    }

    /// <summary>알람을 강제로 발생시킨다(시뮬레이터/테스트용).</summary>
    public void Fault(string text) { AlarmText = text; Go(ChamberState.Alarm); }

    public void Tick()
    {
        _stateTicks++;
        switch (State)
        {
            case ChamberState.Pumping:
                PressureMTorr = Math.Max(5, PressureMTorr * 0.7);   // 지수 감소
                if (PressureMTorr <= 10) Go(ChamberState.Ready);
                break;
            case ChamberState.Processing:
                RfWatt = 500; TempC += 0.8;                         // 공정 중 가열
                if (TempC > OverTempC) Fault("OVER_TEMP");
                else if (_stateTicks >= 100) Go(ChamberState.Ready); // 10초 공정
                break;
            default:
                TempC = Math.Max(25, TempC - 0.3); RfWatt = 0; break;
        }
    }

    void Go(ChamberState s)
    {
        State = s; _stateTicks = 0;
        if (s is ChamberState.Alarm or ChamberState.Idle or ChamberState.Ready) RfWatt = 0;
        if (s == ChamberState.Idle && AlarmText is null) PressureMTorr = Math.Max(PressureMTorr, 5);
    }
}
