using EqLink.Host;
using EqLink.Simulator;
using Xunit;

namespace EqLink.Tests;

/// <summary>v0 의 "정상 경로"만 검증한다. 장애 시나리오 테스트는 여러분이 v1 을 만들며 추가한다(ROADMAP 참고).</summary>
public class BaselineHostTests
{
    [Fact]
    public async Task V0_receives_telemetry_from_simulator()
    {
        await using var sim = new EquipmentServer();
        sim.Start();
        var client = new HostClientV0();
        using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));
        var th = new Thread(() => { try { client.Run("127.0.0.1", sim.Port, cts.Token); } catch { } }) { IsBackground = true };
        th.Start();
        await Task.Delay(1000);
        Assert.True(client.Received >= 5, $"received={client.Received}");
    }
}
