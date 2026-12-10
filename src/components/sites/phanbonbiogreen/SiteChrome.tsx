import { Floaters } from "./Floaters";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Floaters />
    </div>
  );
}
