import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServiceCategories } from '@/components/sections/ServiceCategories';
import { SpecialtiesSection } from '@/components/sections/SpecialtiesSection';
import { FeaturedDoctorsSection } from '@/components/sections/FeaturedDoctorsSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { WhyBookWithUsSection } from '@/components/sections/WhyBookWithUsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { TrustedCompaniesSection } from '@/components/sections/TrustedCompaniesSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { AppDownloadSection } from '@/components/sections/AppDownloadSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { CTABanner } from '@/components/sections/CTABanner';

export function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <ServiceCategories />
      <SpecialtiesSection />
      <FeaturedDoctorsSection />
      <WhyChooseUsSection />
      <WhyBookWithUsSection />
      <TestimonialsSection />
      <StatsSection />
      <TrustedCompaniesSection />
      <FAQSection />
      <AppDownloadSection />
      <BlogSection />
      <CTABanner />
    </Layout>
  );
}
