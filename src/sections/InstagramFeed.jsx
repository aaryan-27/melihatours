import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight, Heart, MessageCircle as Comment } from 'lucide-react';
import { BRAND } from '../utils/whatsapp';
import SectionTitle from '../components/SectionTitle';
import { asset } from '../utils/asset';

const posts = [
  { src: asset('/1.jpeg'), likes: '2.4k', comments: 48 },
  { src: asset('/5.jpeg'), likes: '1.9k', comments: 31 },
  { src: asset('/6.jpeg'), likes: '3.1k', comments: 62 },
  { src: asset('/8.jpeg'), likes: '4.2k', comments: 91 },
  { src: asset('/10.jpeg'), likes: '1.7k', comments: 25 },
  { src: asset('/11.jpeg'), likes: '1.5k', comments: 19 },
  { src: asset('/14.jpeg'), likes: '2.8k', comments: 54 },
  { src: asset('/17.jpeg'), likes: '1.2k', comments: 16 },
];

const InstagramFeed = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(228,64,95,0.08),transparent_60%)] -z-10" />
      <div className="container-luxury">
        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="On Instagram"
              title="Live from @meliha_tour.n.travel"
              subtitle="Daily Kashmir — golden mornings, snowy gondolas, romantic shikaras and the stories of every traveler who passes through Meliha."
              align="left"
            />
          </div>
          <div className="lg:col-span-5">
            <div className="glass-dark rounded-2xl p-6 flex items-center gap-5">
              <div className="relative shrink-0">
                <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400 blur-md opacity-60" />
                <div className="relative w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400">
                  <div className="w-full h-full rounded-full bg-primary grid place-items-center">
                    <Instagram className="w-7 h-7 text-snow" />
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display text-lg text-snow truncate">@meliha_tour.n.travel</div>
                <div className="text-xs text-softgray">Curated Kashmir Journeys • Houseboats • Honeymoons</div>
                <div className="flex items-center gap-4 mt-2 text-[11px] text-softgray">
                  <span><strong className="text-snow">12.4k</strong> followers</span>
                  <span><strong className="text-snow">486</strong> posts</span>
                </div>
              </div>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2 rounded-full bg-gold-gradient text-primary text-xs font-semibold inline-flex items-center gap-1.5 hover:shadow-gold-glow transition-shadow"
              >
                Follow
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {posts.map((p, i) => (
            <motion.a
              key={i}
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={p.src}
                alt={`Instagram post ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center">
                <div className="text-center">
                  <Instagram className="w-7 h-7 text-snow mx-auto mb-3" />
                  <div className="flex items-center justify-center gap-4 text-xs text-snow">
                    <span className="inline-flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" /> {p.likes}</span>
                    <span className="inline-flex items-center gap-1"><Comment className="w-3.5 h-3.5 text-snow" /> {p.comments}</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary/60 backdrop-blur grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-3.5 h-3.5 text-snow" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline group"
          >
            <Instagram className="w-4 h-4" />
            View Full Instagram
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
