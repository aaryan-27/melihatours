import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import TrustIndicators from '../sections/TrustIndicators';
import FeaturedPackages from '../sections/FeaturedPackages';
import PopularDestinations from '../sections/PopularDestinations';
import WhyChooseUs from '../sections/WhyChooseUs';
import HouseboatShowcase from '../sections/HouseboatShowcase';
import Testimonials from '../sections/Testimonials';
import InstagramFeed from '../sections/InstagramFeed';
import CTABanner from '../sections/CTABanner';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'Meliha Tour & Travels',
  description: 'Luxury Kashmir tour operator specializing in honeymoon, family, luxury and adventure packages.',
  url: 'https://melihatours.com',
  telephone: '+916005774054',
  areaServed: 'Kashmir, India',
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Srinagar',
    addressRegion: 'Jammu & Kashmir',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/meliha_tour.n.travel/',
    'https://www.instagram.com/ox_mehraj_wani_/',
  ],
};

const Home = () => {
  return (
    <>
      <SEO
        title="Luxury Kashmir Tours"
        description="Discover the beauty of Kashmir with Meliha Tour & Travels — luxury houseboats, honeymoon trips, family vacations and unforgettable adventure tours."
        keywords="Kashmir tour package, Kashmir honeymoon, houseboat booking, Srinagar tour, Gulmarg, Pahalgam, Sonmarg, luxury Kashmir, family Kashmir trip"
        schema={schema}
      />
      <Hero />
      <TrustIndicators />
      <FeaturedPackages />
      <PopularDestinations />
      <WhyChooseUs />
      <HouseboatShowcase />
      <Testimonials />
      <InstagramFeed />
      <CTABanner />
    </>
  );
};

export default Home;
