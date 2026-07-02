import { motion } from "motion/react";
import { Phone, MapPin } from "lucide-react";

const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a1118 0%, #131C25 100%)" }}
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, #F3B982, transparent 70%)", filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, #E1F2F0, transparent 70%)", filter: "blur(80px)" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-[#F3B982]/60 mb-3">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Plan Your Event With Us
          </h2>
          <p className="text-[#BFC8D2] max-w-md mx-auto">
            Reach out to Vijay directly — we reply within minutes on WhatsApp.
          </p>
        </motion.div>

        {/* Contact card */}
        <motion.div
          className="rounded-3xl border border-[#F3B982]/20 p-8 sm:p-10 text-center mb-6"
          style={{ background: "rgba(19,28,37,0.75)", backdropFilter: "blur(20px)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {/* VS badge */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center border border-[#F3B982]/30 mx-auto mb-4"
            style={{ background: "radial-gradient(circle, rgba(243,185,130,0.15), transparent)" }}
          >
            <span className="text-2xl font-bold text-[#F3B982]">VS</span>
          </div>

          <h3 className="text-2xl font-semibold text-white mb-0.5">Vijay</h3>
          <p className="text-[#E1F2F0]/45 text-xs tracking-widest uppercase mb-6">
            VS Creation — Owner
          </p>

          {/* WhatsApp — primary CTA */}
          <motion.a
            href="https://wa.me/918754869519"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-xl font-bold text-white mb-4"
            style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
            whileHover={{ scale: 1.04, boxShadow: "0 0 35px rgba(37,211,102,0.35)" }}
            whileTap={{ scale: 0.97 }}
          >
            <WaIcon />
            87548 69519
          </motion.a>

          {/* Call */}
          <div>
            <a
              href="tel:+918754869519"
              className="inline-flex items-center gap-2 text-sm text-[#E1F2F0]/55 hover:text-[#F3B982] transition-colors"
            >
              <Phone size={14} />
              Call: 87548 69519
            </a>
          </div>

          {/* Location */}
          <div className="mt-5 inline-flex items-center gap-2 text-sm text-[#BFC8D2]/60">
            <MapPin size={14} className="text-[#F3B982]" />
            All over Chennai, Tamil Nadu
          </div>

          <p className="mt-6 text-[#F3B982]/40 text-xs italic">
            "Our Customer Satisfaction First. Business Next."
          </p>
        </motion.div>

        {/* Full Chennai map */}
        <motion.div
          className="rounded-2xl overflow-hidden border border-[#F3B982]/15"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ height: 380 }}
        >
          <iframe
            title="VS Creation DJ Events — Chennai, Tamil Nadu"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.88!2d80.06998!3d13.04766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea519f5b4d%3A0x03a1279b6b49b276!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1751600000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{
              border:   0,
              display:  "block",
              /* dark-mode map: invert colours then re-correct hue */
              filter:   "invert(0.9) hue-rotate(180deg) brightness(0.88) contrast(1.05) saturate(0.9)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

      </div>
    </section>
  );
}
