type AppRelease = {
  name: string;
  version: string;
  // 실제 주소가 정해지기 전에는 null로 두면 버튼이 "준비 중"으로 표시됩니다.
  downloadUrl: string | null;
  releaseUrl: string | null;
};

// 홈 "앱 다운로드" 섹션에 쓰는 앱 정보입니다.
// 스토어나 릴리스 주소가 정해지면 링크만 채우면 됩니다.
export const appRelease: AppRelease = {
  name: 'Reflua 앱',
  version: 'v1.0.0',
  downloadUrl: null,
  releaseUrl: null,
};
