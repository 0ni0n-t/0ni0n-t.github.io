---
title: "[X 보안 이슈 데일리] 2026-12-12 (1차 출처 검증 반영)"
category: tech-docs
sub: "X 보안 이슈 데일리"
description: "2026-12-12 X에 올라온 보안 이슈 6건을, 2026-12-13에 Intel·Xen XSA·CISA KEV·Vates·quarkslab 등 1차 출처로 직접 검증해 정정한 판입니다."
---

X(트위터)에 올라온 최신 보안 이슈를 매일 모아 링크와 한 줄 요약으로 남깁니다. 처음에는 모두 게시물(2차 인용) 기준이었는데, **2026-12-13에 각 항목의 공식 1차 출처를 직접 열어 확인하고 이 판으로 정정했습니다.** 확인된 항목에는 1차 출처 링크를 달았고, 게시물 주장이 1차 출처와 어긋난 항목(2·6번)은 **정정**으로 표시했습니다. NVD 본문은 접근하지 못해 CVE 번호 자체의 NVD 기록까지는 확인하지 못했습니다(해당 부분은 미확인).

| # | 이슈 | 한 줄 요약 | 링크 |
|---|---|---|---|
| 1 | Etherscape (Intel INT31) | Intel 뉴스룸 확인: Black Hat Europe(런던) 2026-12-10 "Escape the Ether" 발표로, SR-IOV 네트워크 카드의 제어 평면을 노려 클라우드 격리를 깨는 기법입니다. high/critical 25건 이상이 묶여 있고 공개 전에 패치·완화가 배포됐습니다. "하이퍼바이저 종류와 무관"·"실제 악용 없음"은 2차 보도이고 Intel 페이지에서는 확인되지 않았습니다. 개별 CVE 목록은 정보 부족. | [Intel](https://www.intel.com/content/www/us/en/newsroom/news/client-computing/etherscape-network-cards-cloud-isolation.html) · [X](https://x.com/TweetThreatNews/status/2131361389897723949) · [X](https://x.com/vulnfox_ai/status/2131373685873508721) |
| 2 | Xen 관련 CVE 3건 (**정정**) | 처음에 "Xen 하이퍼바이저 취약점"으로 적었으나, 1차 출처(XSA-544/546) 확인 결과 **Xen 하이퍼바이저가 아니라 Linux의 Xen PV 드라이버** 결함입니다. CVE-2026-145923·145927(XSA-544, PV frontend/backend 상호 UAF), CVE-2026-145925(XSA-546, xen-netback 멀티캐스트 필터 경쟁 → 메모리 손상)이고 모두 2026-12-09 공개입니다. Qubes OS 영향 있음(QSB-129). dom0 영향 여부는 확인하지 못했습니다. | [XSA-544](https://xenbits.xen.org/xsa/advisory-544.html) · [XSA-546](https://xenbits.xen.org/xsa/advisory-546.html) · [Qubes](https://www.qubes-os.org/security/xsa/) · [X](https://x.com/DarkWebInformer/status/2131506876722434103) |
| 3 | Xen Orchestra 인증 우회 CVE-2026-133469 | Vates 보안 공지 확인: 쿠키에 빈 객체 토큰(`j:{}`)을 넣으면 첫 저장 토큰이 반환돼 관리자 접근이 됩니다(CVSS 9.8). 공개 2026-11-20, xo-server 5.213.1/5.211.2에서 수정됐습니다. | [Vates](https://github.com/vatesfr/xen-orchestra/security/advisories/GHSA-2r3w-c2vx-fv5g) · [X](https://x.com/dahaozi130/status/2128761424516399548) |
| 4 | Azure API Management, KEV 등재 | CISA KEV 목록 확인: Azure API Management(CVE-2026-139934)와 PingIDM 2건(CVE-2026-80325, 80326)이 2026-12-04 실제 악용 목록(KEV)에 추가됐습니다. | [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) · [X](https://x.com/CISACyber/status/2128943811678134521) |
| 5 | NemesIIS CVE-2026-142748 | CISA KEV 확인: Microsoft .NET Framework 취약점으로 2026-12-09 KEV에 올랐습니다(패치 12-08 → 약 1일). 성격은 "ASP.NET 컴파일 결함"보다 pre-auth RCE로 보도됩니다. 함께 공개된 HTTP.sys 정보노출은 별건(CVE-2026-145705, "iis2bleed", 2차 보도)입니다. | [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) · [X](https://x.com/hackthebox_eu/status/2131373460190376168) |
| 6 | quarkslab QEMU 스냅샷 퍼징 (**정정**) | 게시물의 "퍼저로 CVE-2026-9539를 찾았다"는 주장은 1차 출처와 어긋납니다. quarkslab 글(2026-10-27)은 그 버그를 **찾은** 글이 아니라, 자신들의 LibAFL-QEMU 스냅샷 퍼저가 처음에 그 버그를 **놓친 이유**를 분석한 글입니다. 대상은 libslirp(QEMU 사용자 모드 네트워크)의 OOB read이고, 실제 발견자는 STAR Labs입니다. | [quarkslab](https://blog.quarkslab.com/snapshotting-our-way-to-cve-2026-9539.html) · [X](https://x.com/0xor0ne/status/2130936203658531122) |

> 검증 기록: `10_inbox/community/20261213-x-verify.md`. NVD·MSRC 본문은 자동 조회가 막혀 CVE 번호의 NVD 기록까지는 확인하지 못했습니다.
