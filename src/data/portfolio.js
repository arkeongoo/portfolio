export const profile = {
  name: "Nicolas",
  role: "Frontend Developer",
  location: "Seoul, KR",
  email: "d29503@example.com",
  tagline: "깔끔하고 빠른 제품 경험을 설계·구현합니다.",
  summary:
    "React 기반으로 제품을 만드는 프론트엔드 개발자입니다. 사용자 관점에서 문제를 정의하고, 재사용 가능한 컴포넌트/패턴으로 정리하며, 성능·접근성·DX를 균형 있게 개선하는 것을 선호합니다.",
  links: {
    github: "https://github.com/yourname",
    linkedin: "https://www.linkedin.com/in/yourname/",
    blog: "https://yourblog.example.com",
    resume: "#",
  },
  highlights: [
    { label: "Projects", value: "12+" },
    { label: "Core", value: "UI/UX" },
    { label: "Focus", value: "Perf" },
  ],
};

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Next.js"] },
  { group: "Quality", items: ["Testing Library", "Jest", "Playwright", "ESLint/Prettier"] },
  { group: "Workflow", items: ["Git/GitHub", "CI/CD", "Figma", "Storybook", "Agile"] },
];

export const experience = [
  {
    company: "Workspace Inc.",
    role: "Frontend Engineer (Intern)",
    period: "2025.07 – 2025.12",
    bullets: [
      "핵심 화면 리팩터링으로 렌더링 비용 절감 및 체감 성능 개선",
      "디자인 시스템 컴포넌트 10+개 구축 및 문서화",
      "에러 처리/로깅 표준화로 운영 이슈 대응 시간 단축",
    ],
    tech: ["React", "TypeScript", "TanStack Query", "Tailwind"],
  },
  {
    company: "Team Project",
    role: "Frontend Lead",
    period: "2025.03 – 2025.06",
    bullets: [
      "인증/권한/라우팅 구조 설계 및 공통 레이아웃 구성",
      "접근성(a11y) 및 키보드 내비게이션 지원",
      "GitHub Actions로 린트/테스트 자동화",
    ],
    tech: ["React", "Vite", "GitHub Actions"],
  },
];

export const projects = [
  {
    title: "Nimbus — Finance Dashboard",
    period: "2025.11",
    description:
      "소비 데이터를 자동 분류하고 인사이트를 제공하는 대시보드. 필터/검색/차트 UX를 빠르게 반복 개선했습니다.",
    highlights: [
      "리스트 가상화/메모이제이션으로 렌더링 최적화",
      "반응형 레이아웃 + 접근성 개선",
      "컴포넌트 분리로 재사용성 강화",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    links: { demo: "https://example.com", github: "https://github.com/yourname/nimbus" },
    featured: true,
  },
  {
    title: "Aurora — Team Wiki",
    period: "2025.09",
    description:
      "팀 문서/프로젝트를 태그 기반으로 정리하는 위키. 검색 품질과 편집 UX를 중점으로 개선했습니다.",
    highlights: ["검색 정확도 개선", "마크다운 렌더링 최적화", "권한 기반 UI 분기"],
    stack: ["React", "Vite", "Tailwind"],
    links: { demo: "https://example.com", github: "https://github.com/yourname/aurora" },
    featured: true,
  },
  {
    title: "Pulse — Habit Tracker",
    period: "2025.06",
    description:
      "모바일 중심 습관 관리 서비스. 공통 UI 패턴을 정리해 일관된 UX를 제공했습니다.",
    highlights: ["폼 검증 UX 개선", "컴포넌트 라이브러리화", "라우팅 구조 단순화"],
    stack: ["React", "Vite", "Tailwind"],
    links: { demo: "https://example.com", github: "https://github.com/yourname/pulse" },
    featured: false,
  },
];

export const testimonials = [
  {
    name: "Teammate A",
    role: "Backend Engineer",
    quote: "요구사항을 구조화하고 작은 단위로 빠르게 개선하면서 팀 속도를 끌어올립니다.",
  },
  {
    name: "Designer B",
    role: "Product Designer",
    quote: "디자인 의도를 정확히 구현하면서도 컴포넌트화/재사용성까지 함께 챙깁니다.",
  },
];

export const socials = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Blog", href: profile.links.blog },
];
