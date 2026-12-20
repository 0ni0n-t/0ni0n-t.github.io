---
title: "[X 보안 이슈 데일리] 2026-12-20"
category: tech-docs
sub: "X 보안 이슈 데일리"
description: "2026-12-20 기준으로 최근 보안 이슈 6건을 링크와 짧은 요약으로 정리합니다."
---

| # | 이슈 | 요약 | 링크 |
|---|---|---|---|
| 1 | Cisco ASA·FTD VPN 원격 코드 실행 CVE-2026-131524 | 원격 접속 VPN을 켠 장비에서 로그인 없이 코드를 실행할 수 있습니다(CVSS 10.0). Cisco는 2026-11에 실제 악용을 인지했고 12-16에 권고를 냈습니다. 우회책이 없어 업데이트해야 합니다. 같은 날 CISA 실제 악용 목록(KEV)에 22건이 함께 올랐습니다. | [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) · [CISA](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog) · [X](https://x.com/cvedotnow/status/2133266607937855946) |
| 2 | VMware vCenter 인증 우회 CVE-2026-123903 | 디렉터리 서비스(vmdir)에 네트워크로 접근할 수 있으면 인증 없이 관리자 계정을 만들 수 있습니다(CVSS 9.8). 패치는 11-24에 나왔고 12-15에 KEV에 올랐습니다. vCenter 8.0은 U3m에서 수정됐고 우회책은 없습니다. | [CISA](https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog) · [Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) · [Rapid7](https://www.rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter/) · [X](https://x.com/cyberscastx/status/2125533704709669176) |
| 3 | PingAM·Barracuda ESG·Drupal Core, KEV 등재 | 12-17에 3건이 올랐습니다. PingAM(CVE-2026-133146)은 셀프 가입에서 예약된 이름을 등록해 권한이 올라갈 수 있습니다. Barracuda(CVE-2026-151754)는 인증 없는 명령 실행, Drupal(CVE-2026-154269)은 JSON:API 접근 통제 누락에 따른 정보 노출입니다. | [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) · [Barracuda](https://trust.barracuda.com/security/cve-2026-151754) · [Drupal](https://www.drupal.org/sa-core-2026-020) · [X](https://x.com/CISACyber/status/2133662116192088131) |
| 4 | Node.js 26 `JSON.parse` 메모리 손상 CVE-2026-143945 | 공격자가 보낸 JSON을 Node.js 26 앱이 해석하면 프로세스가 멈추거나 코드가 실행될 수 있습니다. 26.15.1에서 수정됐고 22·24는 영향이 없습니다. Node.js 공지(12-17)에는 실제 악용 언급이 없습니다. | [Node.js](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability) · [X](https://x.com/DailyDarkWeb/status/2133771677951476129) |
| 5 | Mitel MiCollab 취약점 묶음 | Mitel이 CVE-2026-146888, 146868 등 8건의 실제 악용을 확인했고 12-18에 KEV에 올랐습니다. MiCollab은 10.3 HF1(10.3.0.105), MiVB SVI는 R2.1.0.9-6 이상으로 올려야 합니다. | [Mitel](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015) · [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) |
| 6 | Vite 개발 서버 원격 코드 실행 CVE-2026-140097 | `--host`나 `server.host`로 개발 서버를 네트워크에 연 경우, 인증 없는 요청으로 코드가 실행될 수 있습니다(CVSS 4.0 9.1). 12-11에 KEV에 올랐습니다. 6.4.6, 7.3.8, 8.1.7, 8.2.5, 8.3.7에서 수정됐습니다. | [Vite](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) · [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) · [X](https://x.com/TheHackersNews/status/2131649657474552210) |
