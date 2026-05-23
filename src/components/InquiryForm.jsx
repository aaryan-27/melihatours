import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { sendToWhatsApp } from '../utils/whatsapp';

const initial = { name: '', phone: '', date: '', travelers: '2', destination: '', message: '' };

const InquiryForm = ({ defaultPackage = '', compact = false, title = 'Plan My Trip' }) => {
  const [form, setForm] = useState(initial);
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSending(true);
    setTimeout(() => {
      sendToWhatsApp({ ...form, package: defaultPackage });
      setSending(false);
    }, 400);
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative glass-dark rounded-2xl ${compact ? 'p-6' : 'p-8 md:p-10'}`}
    >
      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mb-6">
        <div className="badge-gold mb-3">Free Consultation</div>
        <h3 className="heading-md text-snow">{title}</h3>
        <p className="text-sm text-softgray mt-2">Your inquiry will be sent directly to our WhatsApp.</p>
      </div>
      <div className={`grid ${compact ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-5'}`}>
        <div>
          <label htmlFor="iname" className="label-luxury">Your Name</label>
          <input id="iname" name="name" value={form.name} onChange={onChange} required type="text" className="input-luxury" placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="iphone" className="label-luxury">Phone</label>
          <input id="iphone" name="phone" value={form.phone} onChange={onChange} required type="tel" className="input-luxury" placeholder="+91 98765 43210" />
        </div>
        <div>
          <label htmlFor="idate" className="label-luxury">Travel Date</label>
          <input id="idate" name="date" value={form.date} onChange={onChange} type="date" className="input-luxury" />
        </div>
        <div>
          <label htmlFor="itrav" className="label-luxury">Travelers</label>
          <select id="itrav" name="travelers" value={form.travelers} onChange={onChange} className="input-luxury">
            <option className="bg-secondary">1</option>
            <option className="bg-secondary">2</option>
            <option className="bg-secondary">3</option>
            <option className="bg-secondary">4</option>
            <option className="bg-secondary">5+</option>
          </select>
        </div>
        <div className={compact ? '' : 'md:col-span-2'}>
          <label htmlFor="idest" className="label-luxury">Destination of Interest</label>
          <input id="idest" name="destination" value={form.destination} onChange={onChange} type="text" className="input-luxury" placeholder="Srinagar, Gulmarg, Pahalgam…" />
        </div>
        <div className={compact ? '' : 'md:col-span-2'}>
          <label htmlFor="imsg" className="label-luxury">Tell us about your dream trip</label>
          <textarea id="imsg" name="message" value={form.message} onChange={onChange} rows={4} className="input-luxury resize-none" placeholder="Any preferences, special occasions or questions?" />
        </div>
      </div>
      <button type="submit" disabled={sending} className="btn-primary mt-6 w-full justify-center">
        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {sending ? 'Connecting…' : 'Send to WhatsApp'}
      </button>
      <p className="text-xs text-softgray/70 text-center mt-3">
        We respond within minutes. Your details stay private.
      </p>
    </motion.form>
  );
};

export default InquiryForm;
