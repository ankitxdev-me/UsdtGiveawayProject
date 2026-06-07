import { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Above-the-fold: Load immediately for maximum LCP performance
import Hero from '@/components/Hero';
import LiveStats from '@/components/LiveStats';

// Below-the-fold: Dynamic lazy loading to shrink initial JS bundle payload
const HowItWorks = dynamic(() => import('@/components/HowItWorks'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const RewardTasks = dynamic(() => import('@/components/RewardTasks'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const ReferralSystem = dynamic(() => import('@/components/ReferralSystem'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const Leaderboard = dynamic(() => import('@/components/Leaderboard'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const WinnersShowcase = dynamic(() => import('@/components/WinnersShowcase'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const TrustSection = dynamic(() => import('@/components/TrustSection'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const FAQ = dynamic(() => import('@/components/FAQ'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: false,
  loading: () => <SectionSkeleton />
});

const AdminPanel = dynamic(() => import('@/components/AdminPanel'), {
  ssr: false
});

// Premium dark skeleton loaded as loader placeholder
function SectionSkeleton() {
  return (
    <div className="w-full py-24 bg-binance-dark/20 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-usdt-green border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen text-shared-white select-none w-full overflow-hidden">
      {/* Above-the-Fold sections */}
      <Hero />
      <LiveStats />

      {/* Lazy-Loaded Below-the-Fold sections */}
      <Suspense fallback={<SectionSkeleton />}>
        <RewardTasks />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <HowItWorks />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <ReferralSystem />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Leaderboard />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <WinnersShowcase />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <TrustSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <FAQ />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Footer />
      </Suspense>

      <AdminPanel />
    </main>
  );
}
