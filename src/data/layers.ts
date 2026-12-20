// 바다의 깊이. 위에서 아래로 갈수록 사용자 화면에서 하드웨어로 내려간다.
export const LAYERS = ['애플리케이션·API', '데이터', 'ID·권한', '클라우드 서비스', '컨테이너', '네트워크', 'OS·커널', '하이퍼바이저', '하드웨어'] as const;
export type Layer = (typeof LAYERS)[number];
export const HOW = ['직접 실습', '원문 대조', '개념 레슨', '자료 정리', '활동 기록'] as const;
