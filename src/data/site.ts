export const SITE = {
  title: '0ni0n__T',
  description: '클라우드 보안을 애플리케이션부터 하드웨어까지 공부하고 실습한 기록을 남기는 블로그',
  github: 'https://github.com/0ni0n-t',
};

// 홈의 "먼저 읽을 글". 글 파일 이름(확장자 제외)과 한 줄 소개.
export const PICKS = [
  ['2026-11-25-ecscape-review', '전제 조건과 차단 지점 두 곳을 AWS에서 직접 확인했습니다.'],
  ['2026-11-23-qmon-qemu-ebpf-detect-contain', 'VM을 탈출한 공격자의 행동을 커널에서 거절하는 Go·eBPF 도구입니다.'],
  ['2026-11-23-eks-container-forensics-lab', '정답지를 뺀 증거만으로 9단계 공격을 다시 맞춰 봤습니다.'],
] as const;
