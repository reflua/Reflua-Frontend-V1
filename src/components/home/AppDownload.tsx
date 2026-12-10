import type { ReactNode } from 'react';
import { appRelease } from '../../config/app';
import './app-download.css';

type DownloadButtonProps = {
  href: string | null;
  primary?: boolean;
  children: ReactNode;
};

// 주소가 아직 없으면 누를 수 없는 "준비 중" 표시로 바꿉니다.
function DownloadButton({ href, primary = false, children }: DownloadButtonProps) {
  const className = primary ? 'home-button home-button-primary' : 'home-button';

  if (!href) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        {children}
        <span className="home-button-status">준비 중</span>
      </span>
    );
  }

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

export default function AppDownload() {
  const isReleased = Boolean(appRelease.downloadUrl);

  return (
    <section className="app-download" id="app-download" aria-labelledby="app-download-title">
      <div className="home-container">
        <div className="app-download-card">
          <div className="app-download-copy">
            <span className="home-tag">{isReleased ? '출시' : '출시 예정'}</span>
            <h2 id="app-download-title">{appRelease.name}</h2>
            <p>
              {isReleased
                ? 'Reflua의 첫 앱이 나왔어요. 언제 어디서든 하루를 돌아보고, 마음에 남은 순간을 기록해 보세요.'
                : 'Reflua의 첫 앱을 준비하고 있어요. 곧 언제 어디서든 하루를 돌아보고, 마음에 남은 순간을 기록할 수 있어요.'}
            </p>

            <dl className="app-version">
              <dt>{isReleased ? '최신 버전' : '출시 예정 버전'}</dt>
              <dd>{appRelease.version}</dd>
            </dl>

            <div className="home-buttons">
              <DownloadButton href={appRelease.releaseUrl}>
                릴리즈 {appRelease.version}
                {appRelease.releaseUrl && (
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="m4.5 2.5 3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </DownloadButton>
              <DownloadButton href={appRelease.downloadUrl} primary>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2.5v8m0 0L4.5 7M8 10.5 11.5 7M3 13.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                다운로드
              </DownloadButton>
            </div>
          </div>

          <div className="phone-mockup" aria-hidden="true">
            <div className="phone-screen">
              <span className="home-moon phone-moon" />
              <span className="phone-name">Reflua</span>
              <span className="phone-lines">
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
