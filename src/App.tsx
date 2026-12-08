import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhySellSection } from './components/WhySellSection';
import { RequirementsSection } from './components/RequirementsSection';
import { FulfillmentSection } from './components/FulfillmentSection';
import { BenefitsSection } from './components/BenefitsSection';
import { StoriesSection } from './components/StoriesSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductOpportunityExplorerPage } from './components/ProductOpportunityExplorerPage';
import { AutomatePricingPage } from './components/AutomatePricingPage';
import {
  AuthModal,
  CompareModal,
  LegalModal,
  SearchModal,
  StepDetailModal,
} from './components/Modals';
import { LaunchStep } from './data/globalSellingData';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'opportunity-explorer' | 'automate-pricing'>('home');
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'login' | 'register';
  }>({ open: false, mode: 'register' });

  const [selectedStep, setSelectedStep] = useState<LaunchStep | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalType, setLegalType] = useState<'about' | 'privacy' | 'terms' | null>(
    null
  );

  const openRegister = () => setAuthModal({ open: true, mode: 'register' });
  const openAuth = (mode: 'login' | 'register') =>
    setAuthModal({ open: true, mode });

  const openOpportunityExplorer = () => {
    setActivePage('opportunity-explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAutomatePricing = () => {
    setActivePage('automate-pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (targetId?: string) => {
    setActivePage('home');
    window.setTimeout(() => {
      if (targetId && targetId !== 'hero' && targetId !== 'top') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        onOpenAuth={openAuth}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateHome={activePage !== 'home' ? navigateHome : undefined}
      />

      <main className="flex-1">
        {activePage === 'opportunity-explorer' ? (
          <ProductOpportunityExplorerPage
            onBack={() => navigateHome('manage-and-grow')}
            onStartSelling={openRegister}
            onLogin={() => openAuth('login')}
          />
        ) : activePage === 'automate-pricing' ? (
          <AutomatePricingPage
            onBack={() => navigateHome('manage-and-grow')}
            onStartSelling={openRegister}
            onLogin={() => openAuth('login')}
            onOpenNewSellerGuide={() => navigateHome('how-it-works')}
          />
        ) : (
          <>
            <HeroSection onStartSelling={openRegister} />
            <WhySellSection
              onSelectStepModal={(step) => setSelectedStep(step)}
              onStartSelling={openRegister}
              onOpenOpportunityExplorer={openOpportunityExplorer}
              onOpenAutomatePricing={openAutomatePricing}
            />
            <RequirementsSection onStartSelling={openRegister} />
            <FulfillmentSection
              onCompareOptions={() => setCompareOpen(true)}
              onStartSelling={openRegister}
            />
            <BenefitsSection />
            <StoriesSection />
            <FaqSection />
            <ContactSection onGetStarted={openRegister} />
          </>
        )}
      </main>

      <Footer onOpenLegal={(type) => setLegalType(type)} />

      {/* Interactive Modals */}
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />

      <StepDetailModal
        step={selectedStep}
        onClose={() => setSelectedStep(null)}
        onStartSelling={openRegister}
      />

      <CompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onStartSelling={openRegister}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
