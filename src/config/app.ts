const organizationUrl = 'https://github.com/reflua';

// 홈 "앱 다운로드" 섹션에 쓰는 앱 정보입니다.
// 스토어나 릴리스 주소가 정해지면 링크만 바꾸면 됩니다.
export const appRelease = {
  name: 'Reflua 앱',
  version: 'v1.0.0',
  downloadUrl: organizationUrl,
  releaseUrl: organizationUrl,
} as const;
