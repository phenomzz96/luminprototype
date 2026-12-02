import { About } from '../components/public/About';
import { Features } from '../components/public/Features';
import { Gallery } from '../components/public/Gallery';
import { Hero } from '../components/public/Hero';
import { Process } from '../components/public/Process';
import { PublicShell } from '../components/public/PublicShell';
import { Summary } from '../components/public/Summary';
import { Team } from '../components/public/Team';
import { Videos } from '../components/public/Videos';

export default function HomePage() {
  return (
    <PublicShell page="home">
      {(data, { visible }) => (
        <main>
          <Hero content={data.content} settings={data.settings} />
          <About content={data.content} />
          <Features items={data.features} intro={data.content.features_intro} />
          <Gallery items={data.gallery} intro={data.content.gallery_intro} />
          <Process items={data.stages} intro={data.content.process_intro} />
          {visible.has('videos') && <Videos items={data.videos} intro={data.content.videos_intro} />}
          <Team items={data.team} intro={data.content.team_intro} showGroupLink />
          <Summary content={data.content} />
        </main>
      )}
    </PublicShell>
  );
}
