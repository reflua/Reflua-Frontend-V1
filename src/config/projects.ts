import { env } from './env';

export type Project = {
  id: string;
  tag: string;
  title: string;
  description: string;
  href: string;
};

// 홈의 "현재 프로젝트" 카드 목록입니다. 1개만 두어도 캐러셀이 자연스럽게 보입니다.
export const projects: Project[] = [
  {
    id: 'app',
    tag: '앱',
    title: 'Reflua 앱',
    description: '하루를 기록하고 돌아볼 수 있는 Reflua의 첫 앱입니다.',
    href: '#app-download',
  },
  {
    id: 'api',
    tag: 'API',
    title: 'Reflua API',
    description: '앱과 가상 기기를 연결하는 Reflua 서버 API입니다.',
    href: '/docs',
  },
  {
    id: 'web',
    tag: '웹',
    title: 'Reflua 웹',
    description: 'Reflua 팀과 프로젝트, API 문서를 소개하는 웹사이트입니다.',
    href: env.githubUrl,
  },
  {
    id: 'insight',
    tag: '분석',
    title: 'Reflua Insight',
    description: '쌓인 기록을 바탕으로 하루의 흐름을 보여주는 프로젝트입니다.',
    href: 'https://github.com/reflua',
  },
];
