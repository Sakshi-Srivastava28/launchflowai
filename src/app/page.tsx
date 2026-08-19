import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ValueStrip } from "@/components/ValueStrip";
import { ProductDemo } from "@/components/ProductDemo";
import { Features } from "@/components/Features";
import { Workflow } from "@/components/Workflow";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <>
      <AuthModal />
      <Navbar session={session} />
      <main className="flex-grow">
        <Hero />
        <ValueStrip />
        <ProductDemo />
        <Features />
        <Workflow />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
