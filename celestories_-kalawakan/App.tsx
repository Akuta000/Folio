
import React, { useState, useCallback } from 'react';
import type { Spread, SpreadId } from './types';
import { 
  CoverSpread, ForewordSpread, TableOfContentsSpread, Section1Spread, Section2Spread, Section3Spread, 
  Section4Spread, Section5Spread, ConstellationSpread, AfterwordSpread, LiteraryLayoutSpread, EpistolaryLayoutSpread
} from './components/Spreads';

const spreads: Spread[] = [
  { id: 'cover', title: 'Cover' },
  { id: 'foreword', title: 'Foreword' },
  { id: 'toc', title: 'Contents' },
  { id: 'section1', title: 'Section I' },
  { id: 'section2', title: 'Section II' },
  { id: 'section3', title: 'Section III' },
  { id: 'section4', title: 'Section IV' },
  { id: 'section5', title: 'Section V' },
  { id: 'constellation', title: 'Constellation' },
  { id: 'afterword', title: 'Afterword' },
  { id: 'literaryLayout', title: 'Literary Layout' },
  { id: 'epistolaryLayout', title: 'Epistolary Layout' },
];

const SpreadComponents: Record<SpreadId, React.FC<any>> = {
  cover: CoverSpread,
  foreword: ForewordSpread,
  toc: TableOfContentsSpread,
  section1: Section1Spread,
  section2: Section2Spread,
  section3: Section3Spread,
  section4: Section4Spread,
  section5: Section5Spread,
  constellation: ConstellationSpread,
  afterword: AfterwordSpread,
  literaryLayout: LiteraryLayoutSpread,
  epistolaryLayout: EpistolaryLayoutSpread,
};

const Header: React.FC = () => (
  <header className="text-center mb-16 py-10 px-5 border-b-2 border-white/20">
    <h1 className="text-4xl md:text-5xl mb-2.5 text-white tracking-[8px]">CELESTORIES</h1>
    <div className="text-lg text-gray-400 italic tracking-[3px]">KALAWAKAN</div>
  </header>
);

interface NavigationProps {
  spreads: Spread[];
  activeSpread: SpreadId;
  onNavClick: (id: SpreadId) => void;
}

const Navigation: React.FC<NavigationProps> = ({ spreads, activeSpread, onNavClick }) => (
  <nav className="flex justify-center gap-3 md:gap-5 flex-wrap mb-12">
    {spreads.map(({ id, title }) => (
      <button
        key={id}
        onClick={() => onNavClick(id)}
        className={`
          font-serif py-3 px-4 md:px-6 text-sm tracking-wider cursor-pointer transition-all duration-300 ease-in-out
          border border-white/30 bg-white/10 text-white
          hover:bg-white/20 hover:shadow-lg hover:shadow-white/20
          ${activeSpread === id ? 'bg-white/25 border-white' : ''}
        `}
      >
        {title}
      </button>
    ))}
  </nav>
);

interface SpreadWrapperProps {
  isActive: boolean;
  children: React.ReactNode;
}

const SpreadWrapper: React.FC<SpreadWrapperProps> = ({ isActive, children }) => {
  const activeClasses = 'opacity-100 translate-y-0 z-10';
  const inactiveClasses = 'opacity-0 translate-y-5 pointer-events-none absolute top-0 left-0 right-0 z-0';
  
  return (
    <div
      className={`
        transition-all duration-500 ease-in-out transform
        w-full
        ${isActive ? activeClasses : inactiveClasses}
      `}
    >
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {children}
      </div>
    </div>
  );
};


function App() {
  const [activeSpread, setActiveSpread] = useState<SpreadId>('cover');

  const handleNavClick = useCallback((id: SpreadId) => {
    setActiveSpread(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  
  return (
    <div className="max-w-7xl mx-auto py-10 px-5">
      <Header />
      <Navigation spreads={spreads} activeSpread={activeSpread} onNavClick={handleNavClick} />
      
      <main className="relative min-h-[600px] mb-16">
        {spreads.map(({ id }) => {
          const Component = SpreadComponents[id];
          return (
            <SpreadWrapper key={id} isActive={activeSpread === id}>
              {id === 'toc' ? (
                <Component spreads={spreads} onNavClick={handleNavClick} />
              ) : (
                <Component />
              )}
            </SpreadWrapper>
          );
        })}
      </main>
    </div>
  );
}

export default App;