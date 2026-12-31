'use client';

import HeroSlider from './HeroSlider';
import NewArrivalsSection from './NewArrivalsSection';
import MostBought from './MostBought';
import CategoriesGrid from './CategoriesGrid';
import MatchTheMood from './MatchTheMood';
import BestPicks from './BestPicks';
import EditorialBanners from './EditorialBanners';
import ProductGrid20 from './ProductGrid20';

const HomepageInteractive = () => {
  return (
    <main>
      <HeroSlider />
      <NewArrivalsSection />
      <MostBought />
      <CategoriesGrid />
      <MatchTheMood />
      <BestPicks />
      <EditorialBanners />
      <ProductGrid20 />
    </main>
  );
};

export default HomepageInteractive;