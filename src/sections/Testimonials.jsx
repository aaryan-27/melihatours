import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Quote, Star } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.08),transparent_50%)] -z-10" />
      <div className="container-luxury">
        <SectionTitle
          eyebrow="Stories of Travel"
          title="Loved by Travelers from Around the World"
          subtitle="Six hundred journeys, thousands of memories, one promise: to make Kashmir feel like home."
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          className="mt-16 !pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="!h-auto">
              <article className="card-luxury p-8 h-full flex flex-col">
                <Quote className="w-10 h-10 text-gold/30 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-snow/90 leading-relaxed flex-1 font-light text-[15px]">
                  "{t.quote}"
                </p>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold/40" />
                  <div>
                    <div className="font-medium text-snow">{t.name}</div>
                    <div className="text-xs text-softgray">{t.location} • {t.package}</div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
