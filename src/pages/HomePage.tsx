import HomeHero from '../components/home/HomeHero';
import './home-page.css';

export default function HomePage() {
  return (
    <main className="page-content home-page" aria-label="소개 페이지">
      <HomeHero />
    </main>
  );
}
