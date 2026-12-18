import { useEffect, useState } from 'react';
import { PageId } from './data/strawberryData';
import { useAuthAndSite } from './context/AuthAndSiteContext';
import SnowfallCanvas from './components/SnowfallCanvas';
import HeaderShell from './components/HeaderShell';
import FooterShell from './components/FooterShell';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import RulesPage from './pages/RulesPage';
import VotePage from './pages/VotePage';
import StaffPage from './pages/StaffPage';
import ApplyPage from './pages/ApplyPage';
import OwnerPanelPage from './pages/OwnerPanelPage';

const VALID_PAGES: PageId[] = ['home', 'rules', 'vote', 'staff', 'apply', 'owner'];

function getPageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'home';
  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(cleanPath as PageId)) {
    return cleanPath as PageId;
  }
  return 'home';
}

export default function App() {
  const { siteConfig } = useAuthAndSite();
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromLocation());
  const [snowOverride, setSnowOverride] = useState<boolean | null>(null);
  const [copiedIp, setCopiedIp] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [username, setUsername] = useState<string>(() => {
    try {
      return localStorage.getItem('sbmc_username') ?? '';
    } catch {
      return '';
    }
  });

  const [edition, setEdition] = useState<'java' | 'bedrock'>(() => {
    try {
      const saved = localStorage.getItem('sbmc_edition');
      return saved === 'bedrock' ? 'bedrock' : 'java';
    } catch {
      return 'java';
    }
  });

  const [claimedVotes, setClaimedVotes] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('sbmc_votes');
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  const snowEnabled =
    snowOverride !== null ? snowOverride : siteConfig.theme.snowEnabledDefault;

  // Apply live theme colors from Owner Panel
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--sbmc-primary', siteConfig.theme.primaryColor);
    root.style.setProperty('--sbmc-secondary', siteConfig.theme.secondaryColor);
    root.style.setProperty('--sbmc-bg', siteConfig.theme.backgroundColor);
    root.style.setProperty('--sbmc-surface', siteConfig.theme.surfaceColor);
    document.title = `${siteConfig.brand.name} — ${siteConfig.brand.editionLabel}`;
  }, [siteConfig.theme, siteConfig.brand.name, siteConfig.brand.editionLabel]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyIp = () => {
    navigator.clipboard?.writeText(siteConfig.brand.ip).catch(() => {});
    setCopiedIp(true);
    window.setTimeout(() => setCopiedIp(false), 2000);
  };

  const handleUpdatePlayer = (nextName: string, nextEdition: 'java' | 'bedrock') => {
    setUsername(nextName);
    setEdition(nextEdition);
    try {
      localStorage.setItem('sbmc_username', nextName);
      localStorage.setItem('sbmc_edition', nextEdition);
    } catch {
      // ignore storage errors
    }
  };

  const handleToggleVoteClaim = (portalId: number) => {
    setClaimedVotes((prev) => {
      const next = prev.includes(portalId) ? prev : [...prev, portalId];
      try {
        localStorage.setItem('sbmc_votes', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[var(--sbmc-bg)] text-slate-100 flex flex-col">
      <SnowfallCanvas
        enabled={snowEnabled}
        intensity={siteConfig.theme.snowIntensity}
      />

      <HeaderShell
        currentPage={currentPage}
        onNavigate={handleNavigate}
        copiedIp={copiedIp}
        onCopyIp={handleCopyIp}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <div key={currentPage} className="animate-page-enter">
          {currentPage === 'home' && (
            <HomePage copiedIp={copiedIp} onCopyIp={handleCopyIp} />
          )}
          {currentPage === 'rules' && <RulesPage />}
          {currentPage === 'vote' && (
            <VotePage
              username={username}
              edition={edition}
              onUpdatePlayer={handleUpdatePlayer}
              claimedVotes={claimedVotes}
              onToggleVoteClaim={handleToggleVoteClaim}
            />
          )}
          {currentPage === 'staff' && <StaffPage />}
          {currentPage === 'apply' && <ApplyPage />}
          {currentPage === 'owner' && (
            <OwnerPanelPage onOpenAuthModal={() => setAuthModalOpen(true)} />
          )}
        </div>
      </main>

      <FooterShell
        onNavigate={handleNavigate}
        copiedIp={copiedIp}
        onCopyIp={handleCopyIp}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowOverride(!snowEnabled)}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onOpenOwnerPanel={() => handleNavigate('owner')}
      />
    </div>
  );
}
