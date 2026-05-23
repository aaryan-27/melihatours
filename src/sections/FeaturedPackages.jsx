import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import { packages } from '../data/packages';

const FeaturedPackages = () => {
  const featured = packages.slice(0, 6);
  return (
    <section className="section-padding relative">
      <div className="container-luxury">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <SectionTitle
            eyebrow="Signature Journeys"
            title="Hand-Crafted Kashmir Packages"
            subtitle="From snow-laced honeymoons to spirited family adventures, each itinerary is shaped around moments that move you."
            align="left"
          />
          <Link to="/packages" className="btn-ghost group hidden md:inline-flex">
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="!pb-14"
        >
          {featured.map((pkg) => (
            <SwiperSlide key={pkg.id} className="!h-auto">
              <PackageCard pkg={pkg} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center md:hidden mt-4">
          <Link to="/packages" className="btn-outline">
            View All Packages
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
