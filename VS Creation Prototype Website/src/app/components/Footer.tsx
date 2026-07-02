import { motion } from "motion/react";
import { ArrowUp, Heart } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#1a2632] to-[#0d1419] border-t border-[#F3B982]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Logo className="h-16 w-auto mx-auto md:mx-0 mb-3" />
            <p className="text-[#E1F2F0]/50 text-sm max-w-xs">
              Premium DJ services &amp; event management.<br />
              Contact Vijay: <a href="tel:+918754869519" className="text-[#F3B982] hover:underline">87548 69519</a>
            </p>
          </div>

          {/* Quick links */}
          <div className="flex gap-8 text-sm">
            {[
              { name: "Home", id: "home" },

              { name: "Pricing", id: "pricing" },
              { name: "Contact", id: "contact" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-[#E1F2F0]/50 hover:text-[#F3B982] transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[#E1F2F0]/10 flex items-center justify-center">
          <p className="text-[#E1F2F0]/40 text-sm text-center">
            © 2026 VS Creation DJ Events · Made with{" "}
            <Heart className="w-3 h-3 inline text-[#F3B982] fill-current" /> in Tamil Nadu
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-[#F3B982] to-[#E8C99A] text-[#131C25] rounded-full shadow-lg hover:shadow-2xl hover:shadow-[#F3B982]/40 transition-all duration-300 z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
