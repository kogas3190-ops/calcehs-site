> **초보자라면 [START_HERE.md](START_HERE.md) 부터 시작하세요.** 아래는 완성 후의 전체 그림(참고용)입니다.

# EqLink — 반도체 식각 장비 통신·상태 모니터링 시스템 (가상 프로젝트)

가상의 식각(Etch) 챔버 장비와, 이를 제어하는 호스트 PC 소프트웨어 사이의 **TCP/IP 통신 안정성**을 다루는 학습용 프로젝트.
스택: **C# / .NET 8 + TCP/IP + async/await + 상태 머신** (장비업계 공통 기술)

## 구성
| 프로젝트 | 역할 |
|---|---|
| `EqLink.Core` | 프로토콜(텍스트, 줄 단위), 텔레메트리/상태 정의 |
| `EqLink.Simulator` | 가상 장비(TCP 서버). 챔버 상태 머신 + **장애 주입**(`SIM DROP/STALL/GARBAGE/OVERTEMP`) |
| `EqLink.Host` | 호스트 제어 SW. 현재 **v0(일부러 취약)** → 여러분이 v1 으로 개선 |
| `EqLink.Tests` | xUnit. 상태 머신 + 통신 장애 시나리오 |

## 실행
```bash
dotnet run --project src/EqLink.Simulator      # 터미널 1: 가상 장비 (127.0.0.1:9000)
dotnet run --project src/EqLink.Host           # 터미널 2: 호스트 v0
printf 'SIM STALL 5000\n' | nc 127.0.0.1 9000  # 장애 주입 예 (다른 클라이언트에서)
dotnet test
```

## 프로토콜 (요약)
```
Host->Equip  PING | CMD PUMP|START|STOP|RESET | SIM DROP|STALL <ms>|GARBAGE|OVERTEMP
Equip->Host  PONG | ACK <cmd> | NAK <cmd> <reason> | TEL <seq> <state> <P> <T> <RF> | ALM <code> <text>
```
`TEL` 의 `seq` 는 장비가 100ms 마다 올리는 번호 → 빠진 번호 = **데이터 누락**.

## 챔버 상태 머신
`Idle -PUMP-> Pumping -> Ready -START-> Processing -> Ready`, 과온 시 `Alarm`, `RESET` 으로 `Idle` 복귀.

## 성과 기준 (목표)
Level 3(안정성) 필수 + Level 4(측정·개선) 1개. 진행은 [ROADMAP.md](ROADMAP.md).
