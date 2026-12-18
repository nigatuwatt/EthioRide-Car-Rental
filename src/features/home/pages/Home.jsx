import { HeroSection } from '../components/HeroSection';
import { SearchSection } from '../components/SearchSection';
import { FeaturedCars } from '../components/FeaturedCars';
import { Categories } from '../components/Categories';
import { HowItWorks } from '../components/HowItWorks';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { PartnersSection } from '../components/PartnersSection';
import { Newsletter } from '../components/Newsletter';

export function Home() {
  return (
    <div>
      <HeroSection />
      <SearchSection />
      <FeaturedCars />
      <Categories />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <PartnersSection />
      <Newsletter />
    </div>
  );
}

export default Home;
