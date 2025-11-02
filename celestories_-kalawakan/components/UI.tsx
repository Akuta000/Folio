
import React from 'react';

interface PageProps {
  children: React.ReactNode;
  pageNumber?: string;
  pageSide: 'left' | 'right';
}

export const Page: React.FC<PageProps> = ({ children, pageNumber, pageSide }) => (
  <div className="bg-white/5 p-8 lg:p-12 border border-white/10 min-h-[600px] relative backdrop-blur-lg">
    {children}
    {pageNumber && (
      <div className={`absolute bottom-5 text-sm text-gray-500 ${pageSide === 'left' ? 'left-5' : 'right-5'}`}>
        {pageNumber}
      </div>
    )}
  </div>
);

interface ImagePlaceholderProps {
  size: 'full' | 'half';
  children: React.ReactNode;
  icon: React.ReactNode;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({ size, children, icon }) => (
  <div className={`
    bg-gradient-to-tr from-white/5 to-white/10 border-2 border-dashed border-white/30 
    flex flex-col items-center justify-center text-gray-500 italic p-5 text-center
    ${size === 'full' ? 'h-[400px]' : 'h-[250px]'}
  `}>
    {icon}
    {children}
  </div>
);

interface SectionTitleProps {
  title: string;
  tagline: string;
  subtitle: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, tagline, subtitle }) => (
  <div className="text-center mb-10">
    <h2 className="text-3xl md:text-4xl mb-2.5 text-white tracking-[4px]">{title}</h2>
    <div className="italic text-gray-400 text-lg">{tagline}</div>
    <div className="text-sm mt-5 text-gray-500">{subtitle}</div>
  </div>
);

interface EpistolaryProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const Epistolary: React.FC<EpistolaryProps> = ({ title, subtitle, children }) => (
  <div className="font-mono text-base leading-loose p-8 bg-black/30 border-l-4 border-white/30 italic text-gray-300">
    <div className="text-center mb-2 not-italic tracking-[2px] text-white">{title}</div>
    <div className="text-center mb-5 not-italic tracking-normal text-sm text-white">{subtitle}</div>
    {children}
  </div>
);

interface ContentPlaceholderProps {
  children: React.ReactNode;
  className?: string;
}

export const ContentPlaceholder: React.FC<ContentPlaceholderProps> = ({ children, className = '' }) => (
  <div className={`bg-white/5 border border-white/20 p-5 my-5 italic text-gray-500 ${className}`}>
    {children}
  </div>
);

interface QuoteProps {
  children: React.ReactNode;
}

export const Quote: React.FC<QuoteProps> = ({ children }) => (
  <div className="text-center italic text-lg my-8 text-white py-5 border-y border-white/20">
    {children}
  </div>
);

export const PiecePlaceholder: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="py-3 border-b border-white/10 last:border-b-0">
    <h4 className="font-bold text-white/90 tracking-wider">{title}</h4>
    <p className="text-sm italic text-gray-400 mt-1">{description}</p>
  </div>
);

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
  </svg>
);

export const StarDivider: React.FC = () => (
  <div className="flex items-center justify-center space-x-4 my-6 text-white/40">
    <StarIcon className="w-3 h-3" />
    <StarIcon className="w-4 h-4" />
    <div className="w-1/3 h-px bg-white/20"></div>
    <StarIcon className="w-5 h-5" />
    <div className="w-1/3 h-px bg-white/20"></div>
    <StarIcon className="w-4 h-4" />
    <StarIcon className="w-3 h-3" />
  </div>
);