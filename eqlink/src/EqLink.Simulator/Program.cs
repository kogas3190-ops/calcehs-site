using EqLink.Simulator;

var port = args.Length > 0 ? int.Parse(args[0]) : 9000;
await using var server = new EquipmentServer(port);
server.Start();
Console.WriteLine($"[SIM] 가상 챔버 장비 시작: 127.0.0.1:{server.Port}  (Ctrl+C 종료)");
await Task.Delay(Timeout.Infinite);
