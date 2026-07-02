import { motion } from "motion/react";
import { Check, Zap } from "lucide-react";

const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "8,000",
    description: "Perfect for intimate parties & small events",
    popular: false,
    features: [
      { emoji: "💡", text: "Light Stand" },
      { emoji: "💡", text: "6 Bar Lights" },
      { emoji: "✨", text: "6 Arm Rotating Lights" },
      { emoji: "💨", text: "Smoke Machine" },
      { emoji: "🫧", text: "Bubble Machine" },
      { emoji: "✨", text: "Laser Machine" },
      { emoji: "🎤", text: "Front Face (4×8)" },
      { emoji: "🔊", text: "2 VR Tops" },
      { emoji: "🔊", text: "2 Don Bass" },
      { emoji: "🚚", text: "Transportation Included" },
    ],
    btn: "Book Basic",
  },
  {
    id: "advanced",
    name: "Advanced",
    price: "13,000",
    description: "Most popular for weddings & birthdays",
    popular: true,
    features: [
      { emoji: "💡", text: "Pair Light Stands" },
      { emoji: "💡", text: "10 Bar Lights" },
      { emoji: "✨", text: "Pair of Rotating Lights" },
      { emoji: "❄️", text: "Cold Fire / Dry Ice" },
      { emoji: "💨", text: "Smoke Machine" },
      { emoji: "🫧", text: "Bubble Machine" },
      { emoji: "✨", text: "Laser Machine" },
      { emoji: "🌟", text: "Honeycomb Chase Lights" },
      { emoji: "🔊", text: "2 VR Tops + 2 Bass Speakers" },
      { emoji: "🎵", text: "Full Sound System" },
      { emoji: "🔥", text: "4 Pyros Included Free" },
    ],
    btn: "Book Advanced",
  },
  {
    id: "premium",
    name: "Premium",
    price: "15,000",
    description: "Luxury package for grand celebrations",
    popular: false,
    features: [
      { emoji: "🌟", text: "Honeycomb Chase" },
      { emoji: "🪩", text: "Mirror Ball" },
      { emoji: "💡", text: "Pair of Sharpys" },
      { emoji: "💡", text: "12 Bar Lights" },
      { emoji: "💨", text: "2 Smoke Machines" },
      { emoji: "🫧", text: "Bubble Machine" },
      { emoji: "✨", text: "6 Arm Rotating Lights" },
      { emoji: "🔥", text: "Fire Machine" },
      { emoji: "✨", text: "Laser Machine" },
      { emoji: "🔊", text: "2 Liner Tops + 2 Bass" },
      { emoji: "🔥", text: "6 Free Pyros" },
    ],
    btn: "Book Premium",
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 px-4"
      style={{ background: "linear-gradient(180deg, #0a1118 0%, #131C25 100%)" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Pricing Packages
          </h2>
          <p className="text-[#BFC8D2] text-base max-w-md mx-auto">
            Transparent pricing — no hidden costs. Contact Vijay:{" "}
            <span className="text-[#F3B982] font-medium">87548 69519</span>
          </p>
        </motion.div>

        {/* Cards grid — ChatGPT layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              className={`
                relative flex flex-col rounded-2xl p-7 border
                ${plan.popular
                  ? "border-[#F3B982]/60 bg-[#1a2235]"
                  : "border-[#E1F2F0]/10 bg-[#111923]"
                }
              `}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
            >
              {/* Popular badge (like ChatGPT "LIMITED TIME") */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-bold text-[#131C25] tracking-wide"
                  style={{ background: "linear-gradient(135deg, #F3B982, #FFD79E)" }}>
                  <Zap size={10} className="fill-current" />
                  MOST POPULAR
                </div>
              )}

              {/* Package name */}
              <h3 className="text-[#BFC8D2] text-sm font-semibold tracking-widest uppercase mb-3">
                {plan.name}
              </h3>

              {/* Price — huge, like ChatGPT */}
              <div className="mb-1">
                <div className="flex items-start gap-1">
                  <span className="text-[#F3B982] text-2xl font-bold mt-1.5">₹</span>
                  <span
                    className="text-5xl sm:text-6xl font-bold leading-none"
                    style={{
                      background: plan.popular
                        ? "linear-gradient(135deg, #F3B982, #FFD79E)"
                        : "none",
                      WebkitBackgroundClip: plan.popular ? "text" : "unset",
                      WebkitTextFillColor: plan.popular ? "transparent" : "#ffffff",
                      color: plan.popular ? "transparent" : "#ffffff",
                    }}
                  >
                    {plan.price}
                  </span>
                </div>
                <p className="text-[#BFC8D2]/50 text-xs mt-0.5">INR / event</p>
              </div>

              {/* Description */}
              <p className="text-[#BFC8D2] text-sm mb-5 leading-relaxed">
                {plan.description}
              </p>

              {/* CTA button */}
              <motion.a
                href="https://wa.me/918754869519"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center justify-center gap-2 w-full py-3 rounded-xl
                  text-sm font-semibold tracking-wide mb-6 transition-all duration-200
                  ${plan.popular
                    ? "bg-[#F3B982] text-[#131C25] hover:bg-[#FFD79E] shadow-lg shadow-[#F3B982]/20"
                    : "bg-transparent border border-[#E1F2F0]/20 text-[#E1F2F0] hover:border-[#F3B982]/40 hover:text-[#F3B982]"
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <WaIcon />
                {plan.btn}
              </motion.a>

              {/* Divider */}
              <div className="w-full h-px bg-[#E1F2F0]/8 mb-5" />

              {/* Feature list — like ChatGPT */}
              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <Check
                        size={14}
                        className={plan.popular ? "text-[#F3B982]" : "text-[#E1F2F0]/50"}
                        strokeWidth={2.5}
                      />
                    </div>
                    <span className="text-[#BFC8D2] text-sm leading-snug">
                      <span className="mr-1">{f.emoji}</span>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          className="text-center text-[#E1F2F0]/25 text-sm mt-10 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          "Our Customer Satisfaction First. Business Next." — Vijay, VS Creation
        </motion.p>
      </div>
    </section>
  );
}
