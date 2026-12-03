import TradeCounter from "@/components/modern/headers/TradeCounter";
import Footer from "@/components/modern/Footer";
import MobileDock from "@/components/layout/MobileDock";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col pb-20 lg:pb-0">
      <TradeCounter />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileDock />
    </div>
  );
}
