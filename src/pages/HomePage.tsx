import AppDownload from '../components/home/AppDownload';
import HomeHero from '../components/home/HomeHero';
import ProjectCarousel from '../components/home/ProjectCarousel';
import { projects } from '../config/projects';
import './home-page.css';

export default function HomePage() {
  return (
    <main className="page-content home-page" aria-label="소개 페이지">
      <HomeHero />
      <ProjectCarousel projects={projects} />
      <AppDownload />
    </main>
  );
}
