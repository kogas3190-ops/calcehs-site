using EqLink.Core;
using EqLink.Simulator;
using Xunit;

namespace EqLink.Tests;

public class ChamberTests
{
    [Fact]
    public void Pump_reaches_ready_then_process_returns_to_ready()
    {
        var c = new Chamber();
        Assert.True(c.Command("PUMP").ok);
        for (int i = 0; i < 100 && c.State != ChamberState.Ready; i++) c.Tick();
        Assert.Equal(ChamberState.Ready, c.State);
        Assert.True(c.Command("START").ok);
        for (int i = 0; i < 100; i++) c.Tick();
        Assert.Equal(ChamberState.Ready, c.State);
    }

    [Fact]
    public void Invalid_transition_is_rejected()
    {
        var c = new Chamber();
        var (ok, reason) = c.Command("START");   // Idle 에서 START 불가
        Assert.False(ok);
        Assert.Equal("INVALID_IN_IDLE", reason);
    }

    [Fact]
    public void Overtemp_raises_alarm_and_needs_reset()
    {
        var c = new Chamber();
        c.Fault("OVER_TEMP");
        Assert.Equal(ChamberState.Alarm, c.State);
        Assert.False(c.Command("PUMP").ok);
        Assert.True(c.Command("RESET").ok);
        Assert.Equal(ChamberState.Idle, c.State);
    }
}
