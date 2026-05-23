import { motion } from 'framer-motion';

const SectionTitle = ({ eyebrow, title, subtitle, align = 'center', light = false }) => {
  const isCenter = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-5 ${isCenter ? 'justify-center' : ''}`}>
          <span className="gold-line" />
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">{eyebrow}</span>
          <span className="gold-line" />
        </div>
      )}
      <h2 className={`heading-xl ${light ? 'text-snow' : 'text-snow'} text-balance`}>{title}</h2>
      {subtitle && (
        <p className="mt-5 text-softgray text-base md:text-lg leading-relaxed text-balance">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
