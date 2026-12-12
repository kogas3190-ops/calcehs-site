# ROADMAP — 한 단계씩 따라가기

원칙: **문제를 재현 → 테스트로 고정 → 고침 → 수치로 확인.** 각 마일스톤은 커밋 1~2개로 끝내세요.
막히면 그 지점의 코드를 저에게 보여주세요. 정답을 바로 주기보다 힌트부터 드립니다.

## M0. 환경 & 기준선 이해 (0.5일)
- [ ] .NET 8 SDK 설치, `dotnet test` 4개 통과 확인
- [ ] 시뮬레이터 + 호스트 v0 실행, `Chamber.cs` 상태 머신 읽기
- [ ] **문제 재현**: `SIM STALL 5000` 주입 → v0 화면이 계속 "정상"처럼 보이는 것 확인 (P1/P5)
- [ ] 산출물: `docs/problems.md` 에 P1~P5 재현 방법과 실제 관찰 결과 기록 (**개선 전 증거**)

## M1. 비동기 통신 + 타임아웃 (1~2일) — Level 2→3
- [ ] `HostClient`(v1) 신규: `TcpClient.ConnectAsync`, `StreamReader.ReadLineAsync(CancellationToken)`
- [ ] 수신 루프 / 송신(PING) 루프 분리, `CancellationToken` 로 종료
- [ ] **Heartbeat**: PING 주기(예 1s), PONG 이 N초 없으면 `CommLost`
- [ ] 테스트: STALL 주입 시 3초 내 `CommLost` 가 되어야 한다
- 학습 포인트: 블로킹 vs async, CancellationToken, `WaitAsync(timeout)`

## M2. 연결 상태 머신 + 재연결 (1~2일)
- [ ] 호스트 연결 상태: `Disconnected → Connecting → Connected → CommLost → Reconnecting`
- [ ] 지수 백오프 재연결(1s,2s,4s… 상한 10s)
- [ ] **안전 상태 전환**: CommLost 시 UI/상태값을 "마지막 값"이 아니라 `UNKNOWN` 으로, 재연결 후 `GET` 으로 상태 재동기화
- [ ] 테스트: `SIM DROP` 후 자동 복구, 복구 시간 기록

## M3. 예외 처리 + 알람 + 로그 (1~2일)
- [ ] `SIM GARBAGE` 에도 죽지 않기 (파싱 실패는 카운트 + 로그)
- [ ] `ALM`/`NAK`/통신 이벤트를 이력으로 저장 (1단계: 파일 로그 → 2단계: SQLite)
- [ ] 알람 발생 시 호스트 동작 규칙 정의 (예: Alarm 중엔 START 송신 차단)
- 학습 포인트: 방어적 파싱, 구조적 로그, SQL 기초

## M4. 측정과 개선 — Level 4 (2~3일)
**주제 하나만 고르세요 (추천: 데이터 누락률 + 복구 시간).**
- [ ] `tools/Bench`(콘솔): 시나리오 반복 실행(DROP×50, STALL×50, 30분 연속)
- [ ] 지표: 평균/p95 지연, `seq` 기반 누락률, 단절→복구 시간, 메모리 증가
- [ ] v0 vs v1 를 **같은 시나리오**로 측정해 표로 비교
- [ ] 병목/개선 1건 (예: 수신 버퍼, 로그 I/O 를 별도 채널로 분리)

## M5. 포트폴리오 정리 (1일)
- [ ] 아키텍처 다이어그램, 상태 머신 다이어그램
- [ ] 실행 영상(장애 주입 → 복구), 측정 결과 표
- [ ] README 에 "문제 정의 → 해결 → 검증 결과" 한 페이지 (**측정한 수치만** 기재)

## 후속 확장 (M5 이후)
WPF 모니터링 UI → PLC(Modbus TCP) 연동 → SECS/GEM(HSMS) 흉내 → EtherCAT 개념 학습
