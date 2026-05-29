import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import Editorial from '../components/Editorial';
import Collection from '../components/Collection';
import Icons from '../components/Icons';
import BrandStory from '../components/BrandStory';

export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <Philosophy />
      <Editorial />
      <Collection />
      <Icons />
      <BrandStory />
    </main>
  );
}
