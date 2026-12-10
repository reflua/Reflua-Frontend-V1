import { Link } from '../../lib/router';
import './home-hero.css';

export default function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-container home-hero-inner">
        <div className="home-hero-copy">
          <span className="home-tag">Reflua Team</span>
          <h1 id="home-hero-title">
            하루를 돌아보는 시간,
            <br />
            Reflua
          </h1>
          <p>
            Reflua는 하루의 기록과 감정을 차분히 돌아볼 수 있도록 돕는 서비스를 만듭니다. 지금 만들고 있는
            프로젝트와 앱을 이곳에서 확인해 보세요.
          </p>
          <div className="home-buttons">
            <a className="home-button home-button-primary" href="#app-download">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.5v8m0 0L4.5 7M8 10.5 11.5 7M3 13.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              앱 다운로드
            </a>
            <Link className="home-button" href="/docs">
              API 문서 보기
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="home-hero-visual" aria-hidden="true">
          <div className="app-icon">
            <span className="home-moon app-icon-moon" />
            <span className="app-icon-sparkle" />
          </div>
        </div>
      </div>
    </section>
  );
}
