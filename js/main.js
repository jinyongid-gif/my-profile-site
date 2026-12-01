/* ============================================================
   ✏️ 여기만 수정하면 되는 개인 데이터
   ============================================================ */

// 기술 스택
const skills = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Git'];

// 프로젝트 목록
// color: 카드 이미지 영역의 그라데이션 색 [시작, 끝] (레퍼런스의 세이지/샌드 톤)
const projects = [
  {
    title: '할 일 관리 앱',
    description: '로컬 스토리지를 활용한 할 일 관리 웹 앱. 드래그 앤 드롭으로 순서를 바꿀 수 있습니다.',
    tags: ['JavaScript', 'CSS'],
    demo: '#',
    github: 'https://github.com/your-username/todo-app',
    emoji: '✅',
    color: ['#D6DFCF', '#A8B89C'],
  },
  {
    title: '날씨 대시보드',
    description: '공개 날씨 API로 도시별 현재 날씨와 주간 예보를 보여주는 대시보드입니다.',
    tags: ['React', 'API'],
    demo: '#',
    github: 'https://github.com/your-username/weather-dashboard',
    emoji: '🌤️',
    color: ['#F4EBDD', '#D9B897'],
  },
  {
    title: '포트폴리오 템플릿',
    description: 'Tailwind CSS로 만든 반응형 포트폴리오 템플릿입니다. 다크모드를 지원합니다.',
    tags: ['Tailwind CSS', 'HTML'],
    demo: '#',
    github: 'https://github.com/your-username/portfolio-template',
    emoji: '🎨',
    color: ['#E9EEE6', '#7A8C6E'],
  },
];

/* ============================================================
   렌더링 함수
   ============================================================ */

function renderSkills() {
  const list = document.getElementById('skills');
  if (!list) return;

  list.innerHTML = skills
    .map(
      (skill) => `
      <li class="reveal rounded-full bg-cream px-4 py-2 text-sm font-medium shadow-soft dark:bg-[#2A332A]">
        ${skill}
      </li>`
    )
    .join('');
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p) => `
      <article class="reveal project-card group flex flex-col rounded-[1.75rem] bg-paper p-4 shadow-soft hover:shadow-softHover dark:bg-[#1E241E]">
        <div class="project-media flex h-52 items-center justify-center overflow-hidden rounded-2xl"
             style="background: linear-gradient(135deg, ${p.color[0]}, ${p.color[1]});">
          <span class="text-6xl drop-shadow-sm" aria-hidden="true">${p.emoji}</span>
        </div>

        <div class="flex flex-1 flex-col px-2 pb-2 pt-6">
          <h3 class="font-display text-2xl font-medium">${p.title}</h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-ink/65 dark:text-cream/65">${p.description}</p>

          <ul class="mt-5 flex flex-wrap gap-2">
            ${p.tags
              .map(
                (t) => `<li class="rounded-full bg-sage-100 px-3 py-1 text-xs font-medium text-sage-700 dark:bg-[#2A332A] dark:text-sage-300">${t}</li>`
              )
              .join('')}
          </ul>

          <div class="mt-6 flex items-center gap-3 text-sm font-semibold">
            <a href="${p.demo}" class="rounded-full bg-ink px-5 py-2.5 text-cream transition hover:opacity-85 dark:bg-cream dark:text-ink">Demo →</a>
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="rounded-full border border-ink/15 px-5 py-2.5 transition hover:bg-sage-100 dark:border-cream/15 dark:hover:bg-[#2A332A]">GitHub</a>
          </div>
        </div>
      </article>`
    )
    .join('');
}

/* ============================================================
   인터랙션
   ============================================================ */

// 다크모드 토글 (localStorage 저장, 실패 시 무시)
function setupTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');

  const apply = (mode) => {
    root.classList.toggle('dark', mode === 'dark');
    if (icon) icon.textContent = mode === 'dark' ? '☀️' : '🌙';
  };

  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (e) {
    /* 저장소 접근 불가 시 무시 */
  }
  const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  apply(initial);

  btn?.addEventListener('click', () => {
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    apply(next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      /* 무시 */
    }
  });
}

// 모바일 메뉴 토글
function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', isOpen);
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });

  // 메뉴 링크 클릭 시 닫기
  menu.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// 스크롤 등장 애니메이션
function setupReveal() {
  const targets = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ============================================================
   초기화
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderProjects();
  setupTheme();
  setupMobileMenu();

  // 렌더링이 끝난 뒤에 reveal 대상을 찾아야 함
  setupReveal();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
