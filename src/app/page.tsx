import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import HowItWorks from '@/components/home/HowItWorks';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TrustBar from '@/components/home/TrustBar';
import Reviews from '@/components/home/Reviews';
import CTASection from '@/components/home/CTASection';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <FeaturedProducts />
      <TrustBar />
      <Reviews />
      <CTASection />
      <Footer />
    </>
  );
}
