import { useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { PricingSection } from './components/PricingSection';
import { ProcessAndValueSection } from './components/ProcessAndValueSection';
import { ProofFaqFooterSection } from './components/ProofFaqFooterSection';
import { PublisherInventorySection } from './components/PublisherInventorySection';
import { VerticalsAndCompareSection } from './components/VerticalsAndCompareSection';
import { BlogArticle, PublisherNiche, TierId } from './data/content';

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TierId>('growth');
  const [selectedPublisherCode, setSelectedPublisherCode] = useState<
    string | undefined
  >(undefined);
  const [selectedPublisherNiche, setSelectedPublisherNiche] = useState<
    PublisherNiche | undefined
  >(undefined);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const openOrderModal = (
    tier: TierId = 'growth',
    publisherCode?: string,
    niche?: PublisherNiche
  ) => {
    setSelectedTier(tier);
    setSelectedPublisherCode(publisherCode);
    setSelectedPublisherNiche(niche);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A]">
      <Navbar onGetStarted={() => openOrderModal('growth')} />

      <main>
        <HeroSection />
        <PricingSection onSelectTier={(tier) => openOrderModal(tier)} />
        <PublisherInventorySection onReserveSite={openOrderModal} />
        <ProcessAndValueSection />
        <VerticalsAndCompareSection onSelectTier={(tier) => openOrderModal(tier)} />
        <ProofFaqFooterSection
          onGetStarted={() => openOrderModal('growth')}
          onOpenArticle={(article) => setActiveArticle(article)}
        />
      </main>

      <OrderModal
        open={orderModalOpen}
        initialTier={selectedTier}
        publisherCode={selectedPublisherCode}
        initialNiche={selectedPublisherNiche}
        onClose={() => setOrderModalOpen(false)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onGetStarted={() => openOrderModal('growth')}
      />
    </div>
  );
}
