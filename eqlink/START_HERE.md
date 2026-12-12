# 🚀 START HERE — 완전 초보자용 코스

> 이 폴더의 `src/`, `tests/` 에 있는 완성 코드는 **지금은 열어보지 마세요.** 나중에 "정답 확인용"입니다.
> 여러분은 아래 레슨에서 **빈 폴더에 직접 타이핑**하면서 만듭니다. 복붙 말고 손으로 치세요. 그게 실력이 됩니다.

## 우리가 만들 것 (한 줄 요약)
**"장비가 보내는 온도를 PC 프로그램이 받아서 보여주는데, 중간에 연결이 끊겨도 죽지 않고 알아서 다시 붙는 프로그램."**

- 장비 = 우리가 만든 가짜 프로그램 (서버)
- PC 프로그램 = 장비를 감시하는 프로그램 (클라이언트)
- 둘이 **TCP/IP** 로 대화합니다. (전화 통화와 같다고 생각하세요: 한쪽이 대기, 한쪽이 전화 걺, 연결되면 서로 말함)

이게 실제 장비 제어 SW 엔지니어가 하는 일의 핵심입니다. 면접에서 "통신이 끊기면 어떻게 하나요?"에 답할 수 있게 되는 게 목표입니다.

## 코스 지도
| 레슨 | 내용 | 시간 |
|---|---|---|
| 0 | 도구 설치 | 30분 |
| 1 | Hello World, 프로그램이 돌아가는 감각 | 30분 |
| 2 | 장비 상태를 코드로 표현 (상태 머신 맛보기) | 1~2시간 |
| 3 | 첫 통신: 가짜 장비 ↔ PC 프로그램 | 1~2시간 |
| 4 | 연결을 끊어보고, 문제를 눈으로 확인 | 1시간 |
| 5~ | 고치기 (타임아웃, 재연결, 로그), 측정 | 이후 같이 |

**각 레슨 끝에서 결과를 저한테 보여주세요(화면 출력 복사).** 확인하고 다음 레슨을 열어드립니다. 한 번에 다 하지 마세요.

---

## 레슨 0. 도구 설치
1. **.NET 8 SDK** 설치: https://dotnet.microsoft.com/download → ".NET 8.0 SDK"
2. 에디터: **Visual Studio Community**(윈도우, "NET 데스크톱 개발" 체크) 또는 **VS Code** + "C# Dev Kit" 확장
3. 터미널(윈도우: PowerShell)에서 확인:
```bash
dotnet --version
```
`8.0.xxx` 가 나오면 성공.

4. 작업 폴더 만들기 (Windows 기준, 앞으로 모든 레슨은 여기서 진행):
```bash
mkdir C:\EqLink
cd C:\EqLink
```
터미널을 새로 열 때마다 `cd C:\EqLink` 로 먼저 이동하세요. (Mac 이면 `mkdir ~/EqLink && cd ~/EqLink`)

✅ **저한테 보여줄 것:** `dotnet --version` 출력

---

## 레슨 1. Hello World
```bash
mkdir lesson1
cd lesson1
dotnet new console
dotnet run
```
`Hello, World!` 가 나옵니다. 이제 `Program.cs` 를 열어서 전부 지우고 이걸 **직접 타이핑**:
```csharp
Console.WriteLine("장비 모니터링 프로그램 시작");

double temperature = 25.0;       // 온도 (소수점 숫자)
string state = "Idle";           // 상태 (글자)

Console.WriteLine("상태: " + state + ", 온도: " + temperature);
```
다시 `dotnet run`.

**과제 (스스로):** 압력 `pressure` 변수를 추가해서 같이 출력해 보세요. 에러가 나면 에러 메시지를 그대로 저한테 주세요. 에러 읽는 연습도 실력입니다.

✅ **보여줄 것:** 최종 `Program.cs` 와 출력

---

## 레슨 2. 장비 상태를 코드로 (상태 머신 맛보기)
장비는 아무때나 아무 동작이나 못 합니다. 예: **대기(Idle) 상태에서만 시작(START) 가능**, 이미 동작 중이면 또 시작 불가. 이렇게 "지금 상태에서 허용되는 동작을 정해둔 것"이 **상태 머신**입니다. 장비 SW의 기본 중 기본입니다.

새 폴더 `lesson2` 에서 `dotnet new console` 후 `Program.cs`:
```csharp
string state = "Idle";

Console.WriteLine("명령을 입력하세요: start / stop / quit");

while (true)
{
    Console.Write($"[{state}] > ");
    string? command = Console.ReadLine();

    if (command == "quit") break;

    if (command == "start")
    {
        if (state == "Idle") { state = "Running"; Console.WriteLine("시작함"); }
        else { Console.WriteLine("지금은 시작할 수 없음 (현재: " + state + ")"); }
    }
    else if (command == "stop")
    {
        if (state == "Running") { state = "Idle"; Console.WriteLine("정지함"); }
        else { Console.WriteLine("지금은 정지할 수 없음 (현재: " + state + ")"); }
    }
    else
    {
        Console.WriteLine("모르는 명령");
    }
}
```
해보세요: `start` → `start`(거절되는지) → `stop` → `stop`(거절되는지).

**과제 (스스로):**
1. `alarm` 명령을 추가: 어느 상태에서든 `Alarm` 상태로 가게.
2. `Alarm` 상태에서는 `reset` 명령만 허용(→ Idle). `start` 는 거절.
(막히면 어디까지 했는지 보여주세요. 힌트를 드립니다.)

✅ **보여줄 것:** 코드와 실행 화면

---

## 레슨 3. 첫 통신 (가짜 장비 ↔ PC 프로그램)
**프로그램 2개**를 만듭니다. (터미널 2개 필요)

```bash
mkdir lesson3
cd lesson3
dotnet new console -n Server
dotnet new console -n Client
```

### 3-1. 장비(Server) — `Server/Program.cs`
```csharp
using System.Net;
using System.Net.Sockets;
using System.Text;

// 가상 장비(서버): 접속한 사람에게 1초마다 온도를 알려준다
var listener = new TcpListener(IPAddress.Loopback, 9000);
listener.Start();
Console.WriteLine("장비 켜짐. 접속 기다리는 중...");

while (true)
{
    TcpClient client = listener.AcceptTcpClient();   // 누가 접속할 때까지 여기서 기다림
    Console.WriteLine("누군가 접속했다!");
    NetworkStream stream = client.GetStream();
    double temp = 25.0;
    try
    {
        while (true)
        {
            temp += 0.5;
            string message = $"TEMP {temp}\n";
            byte[] data = Encoding.ASCII.GetBytes(message);
            stream.Write(data, 0, data.Length);
            Thread.Sleep(1000);
        }
    }
    catch (Exception)
    {
        Console.WriteLine("접속이 끊겼다.");
    }
}
```

### 3-2. PC 프로그램(Client) — `Client/Program.cs`
```csharp
using System.Net.Sockets;

// PC 프로그램(클라이언트): 장비에 접속해서 온도를 받아 화면에 표시
TcpClient client = new TcpClient("127.0.0.1", 9000);
Console.WriteLine("장비에 접속했다.");
StreamReader reader = new StreamReader(client.GetStream());

while (true)
{
    string? line = reader.ReadLine();     // 한 줄 올 때까지 기다림
    if (line == null) { Console.WriteLine("장비와 연결이 끊어졌다."); break; }
    Console.WriteLine("받음: " + line);
}
```

### 실행
- 터미널 A: `cd Server` → `dotnet run`
- 터미널 B: `cd Client` → `dotnet run`

`받음: TEMP 25.5`, `TEMP 26`... 이 1초마다 올라오면 **첫 통신 성공**입니다. 🎉

### 꼭 이해할 단어 (모르면 물어보세요)
- **127.0.0.1** = 내 PC 자신. **9000** = 포트(방 번호).
- **Listener/Accept** = 전화 대기. **TcpClient** = 전화 걸기.
- **Stream** = 데이터가 흐르는 파이프. 보내는 건 `Write`, 받는 건 `ReadLine`.
- `\n` = 줄바꿈. "메시지 끝" 표시로 씀 (이걸 안 쓰면 어디서 끊어 읽을지 모름).

**과제 (스스로):**
1. 서버에서 압력도 같이 보내기: `TEMP 25.5 PRESSURE 10`
2. 클라이언트에서 줄을 받으면 온도 숫자만 뽑아서 `현재 온도: 25.5` 로 출력 (힌트: `line.Split(' ')`)

✅ **보여줄 것:** 두 터미널의 출력

---

## 레슨 4. 일부러 망가뜨려 보기 (이 프로젝트의 핵심 질문)
레슨 3 상태에서 다음을 직접 해보고 **관찰한 것을 적으세요.** (정답 없음, 관찰이 목표)

1. 클라이언트 실행 중 **서버 터미널을 Ctrl+C 로 종료**. 클라이언트는 어떻게 되나요?
2. 서버를 **다시 켜세요.** 클라이언트가 알아서 다시 붙나요?
3. 서버를 켠 채로, 서버 코드의 `Thread.Sleep(1000)` 을 `Thread.Sleep(60000)` 으로 바꿔 실행(= 장비가 말없이 멈춘 상황). 클라이언트 화면은 어떻게 보이나요? **"정상"과 구분이 되나요?**

이 3가지가 바로 실제 현장 문제입니다:
- 끊기면 프로그램이 죽는다 → **예외 처리**
- 끊긴 뒤 복구가 안 된다 → **재연결**
- 장비가 조용히 멈췄는데 모른다 → **타임아웃/하트비트**

다음 레슨부터 이걸 하나씩 고치고, **고치기 전/후를 숫자로 비교**합니다. 그게 포트폴리오 성과가 됩니다.

✅ **보여줄 것:** 1·2·3번 관찰 내용을 본인 말로 3줄

---

## 막혔을 때
- 에러 메시지는 **전체를 복사**해서 보여주세요 (캡처보다 텍스트).
- "어디까지 했고, 뭘 기대했고, 실제로 뭐가 나왔는지" 3가지를 적어주세요.
- 모르는 단어는 부끄러워하지 말고 바로 물어보세요.
