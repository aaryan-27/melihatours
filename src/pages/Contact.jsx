import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import InquiryForm from '../components/InquiryForm';
import { BRAND, quickWhatsApp, callNow } from '../utils/whatsapp';
import { asset } from '../utils/asset';

const Contact = () => {
  return (
    <>
      <SEO title="Contact Us" path="/contact" description="Get in touch with Meliha Tour & Travels — call, WhatsApp or write to plan your perfect Kashmir journey." />
      <PageHero
        eyebrow="Get in Touch"
        title="Let's plan your Kashmir story"
        subtitle="Call, chat or write — we reply within minutes during working hours, and within a few during sleep."
        image={asset('/10.jpeg')}
        height="short"
      />

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-5">
            <motion.button
              onClick={() => quickWhatsApp()}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-luxury p-6 w-full text-left group hover:border-emerald-400/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 grid place-items-center mb-4 group-hover:bg-emerald-500 transition-colors">
                <MessageCircle className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-1">WhatsApp</div>
              <div className="font-display text-xl text-snow">{BRAND.phoneFormatted}</div>
              <div className="text-xs text-softgray mt-2">Tap to start a chat</div>
            </motion.button>

            <motion.button
              onClick={callNow}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card-luxury p-6 w-full text-left group hover:border-gold/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 grid place-items-center mb-4 group-hover:bg-gold transition-colors">
                <Phone className="w-5 h-5 text-gold group-hover:text-primary transition-colors" />
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-1">Phone</div>
              <div className="font-display text-xl text-snow">{BRAND.phoneFormatted}</div>
              <div className="text-xs text-softgray mt-2">9 AM – 10 PM IST</div>
            </motion.button>

            <motion.a
              href={`mailto:${BRAND.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card-luxury p-6 w-full text-left block group"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 grid place-items-center mb-4">
                <Mail className="w-5 h-5 text-gold" />
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-1">Email</div>
              <div className="font-display text-lg text-snow break-all">{BRAND.email}</div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="card-luxury p-6"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 grid place-items-center mb-4">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-1">Office</div>
              <div className="text-sm text-snow">{BRAND.address}</div>
              <div className="text-xs text-softgray mt-2 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gold" /> Mon–Sun • 9am to 10pm
              </div>
            </motion.div>

            <div className="card-luxury p-6">
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-4">Follow Us</div>
              <div className="flex gap-3">
                <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-secondary/60 border border-white/10 hover:border-gold/40 hover:bg-gold/10 transition-all text-sm text-snow">
                  <Instagram className="w-4 h-4 text-gold" /> Meliha
                </a>
                <a href={BRAND.instagramFounder} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-secondary/60 border border-white/10 hover:border-gold/40 hover:bg-gold/10 transition-all text-sm text-snow">
                  <Instagram className="w-4 h-4 text-gold" /> Mehraj
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <InquiryForm title="Send Us a Message" />
            <div className="mt-8 rounded-2xl overflow-hidden border border-white/10 h-80">
              <iframe
                title="Meliha Tour & Travels location"
                src="https://www.google.com/maps?q=Dal+Lake+Srinagar+Kashmir&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1) brightness(0.85)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
