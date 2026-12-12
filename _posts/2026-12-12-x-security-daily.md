---
title: "[X 보안 이슈 데일리] 2026-12-12"
category: tech-docs
sub: "X 보안 이슈 데일리"
description: "2026-12-12 X에 올라온 보안 이슈 6건을 링크와 한 줄 요약으로 정리합니다."
---

X(트위터)에 올라온 최신 보안 이슈를 매일 모아 링크와 한 줄 요약으로 남깁니다. 요약은 게시물을 기준으로 썼고, 1차 출처를 확인하지 못한 항목은 따로 표시했습니다.

| # | 이슈 | 한 줄 요약 | 링크 |
|---|---|---|---|
| 1 | Etherscape (Intel INT31) | SR-IOV NIC의 호스트 드라이버 결함을 이용해, 하이퍼바이저 종류와 상관없이 게스트 VM에서 호스트 커널 코드 실행까지 가는 VM 탈출 기법입니다. Black Hat Europe에서 발표됐습니다. (1차 출처 미확인) | [X](https://x.com/TweetThreatNews/status/2131361389897723949) · [X](https://x.com/vulnfox_ai/status/2131373685873508721) |
| 2 | Xen 취약점 3건 | Xen 메모리 손상 취약점 3건(CVE-2026-145923, 145925, 145927)이 공개됐습니다. Qubes OS의 격리 VM과 dom0에 영향이 있습니다. (1차 출처 미확인) | [X](https://x.com/DarkWebInformer/status/2131506876722434103) |
| 3 | Xen Orchestra 인증 우회 | 조작한 쿠키 하나로 Xen Orchestra 로그인을 건너뛸 수 있다는 취약점(CVE-2026-133469)입니다. (1차 출처 미확인) | [X](https://x.com/dahaozi130/status/2128761424516399548) |
| 4 | Azure API Management, KEV 등재 | CISA가 Azure API Management 취약점(CVE-2026-139934)과 PingIDM 취약점 2건을 실제 악용 목록(KEV)에 추가했습니다. (1차 출처 미확인) | [X](https://x.com/CISACyber/status/2128943811678134521) |
| 5 | NemesIIS (IIS) | IIS의 ASP.NET 컴파일 결함(CVE-2026-142748)이 공개 24시간 만에 KEV에 올랐습니다. HTTP.sys 정보 노출 취약점이 함께 공개됐습니다. (1차 출처 미확인) | [X](https://x.com/hackthebox_eu/status/2131373460190376168) |
| 6 | QEMU 스냅샷 퍼징 (quarkslab) | LibAFL-QEMU의 증분 스냅샷으로 상태 기계를 탐색해 CVE-2026-9539를 찾은 과정을 다룬 글입니다. (1차 출처 미확인) | [X](https://x.com/0xor0ne/status/2130936203658531122) |
