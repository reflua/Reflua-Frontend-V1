import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '../../config/projects';
import { Link } from '../../lib/router';
import './project-carousel.css';

type ProjectCarouselProps = {
  projects: Project[];
};

type ScrollState = {
  overflow: boolean;
  atStart: boolean;
  atEnd: boolean;
};

const EDGE_TOLERANCE = 4;

function ProjectLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith('/')) {
    return (
      <Link className="project-card-link" href={href}>
        {children}
      </Link>
    );
  }

  return (
    <a className="project-card-link" href={href}>
      {children}
    </a>
  );
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [scroll, setScroll] = useState<ScrollState>({ overflow: false, atStart: true, atEnd: true });

  const updateScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setScroll({
      overflow: maxScroll > EDGE_TOLERANCE,
      atStart: track.scrollLeft <= EDGE_TOLERANCE,
      atEnd: track.scrollLeft >= maxScroll - EDGE_TOLERANCE,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScroll();
    const observer = new ResizeObserver(updateScroll);
    observer.observe(track);
    track.addEventListener('scroll', updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateScroll);
    };
  }, [updateScroll, projects.length]);

  const scrollByCard = (direction: 1 | -1) => {
    // 끝에 닿은 버튼은 포커스를 잃지 않도록 disabled 대신 aria-disabled로 두고, 클릭만 막습니다.
    if (direction === -1 ? scroll.atStart : scroll.atEnd) return;

    const track = trackRef.current;
    const card = track?.querySelector('li');
    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="project-section" aria-labelledby="project-section-title">
      <div className="home-container">
        <div className="project-section-header">
          <div>
            <h2 id="project-section-title">현재 프로젝트</h2>
            <p>Reflua 팀이 지금 만들고 있는 프로젝트입니다.</p>
          </div>

          {/* 넘칠 카드가 없으면(카드 1개 등) 화살표를 숨깁니다. */}
          {scroll.overflow && (
            <div className="project-arrows">
              <button
                className="home-icon-button"
                type="button"
                aria-label="이전 프로젝트"
                aria-controls="project-track"
                aria-disabled={scroll.atStart}
                onClick={() => scrollByCard(-1)}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                className="home-icon-button"
                type="button"
                aria-label="다음 프로젝트"
                aria-controls="project-track"
                aria-disabled={scroll.atEnd}
                onClick={() => scrollByCard(1)}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <ul className="project-track" id="project-track" ref={trackRef} aria-label="프로젝트 목록">
          {projects.map((project) => (
            <li className="project-card" key={project.id}>
              <div className="project-thumbnail" aria-hidden="true">
                <span className="home-moon" />
              </div>
              <div className="project-body">
                <span className="home-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ProjectLink href={project.href}>
                  자세히 보기
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="m4.5 2.5 3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </ProjectLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
