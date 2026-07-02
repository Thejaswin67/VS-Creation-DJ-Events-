import { Toaster } from "sonner";
import { Navigation }      from "./components/Navigation";
import { HeroSection }     from "./components/HeroSection";
import { PricingSection }  from "./components/PricingSection";
import { ContactSection }  from "./components/ContactSection";
import { Footer }          from "./components/Footer";
import { Loader }          from "./components/Loader";
import { ScrollProgress }  from "./components/ScrollProgress";
import { CursorEffect }    from "./components/CursorEffect";
import { FloatingActions } from "./components/FloatingActions";

export default function App() {
  return (
    <>
      {/* ── Global micro-interaction layers ─── */}
      <Loader />
      <ScrollProgress />
      <CursorEffect />

      {/* ── Page shell ───────────────────────── */}
      <div className="min-h-screen bg-[#131C25] text-[#E1F2F0] overflow-x-hidden">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#131C25",
              color:      "#E1F2F0",
              border:     "1px solid #F3B982",
            },
          }}
        />

        <Navigation />

        <main>
          <HeroSection />
          <PricingSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      {/* ── Floating action buttons (WhatsApp + Call + Back-to-top) ── */}
      <FloatingActions />
    </>
  );
}
