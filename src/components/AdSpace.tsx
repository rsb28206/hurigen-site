import { useEffect, useRef } from 'react';

interface AdSpaceProps {
  size?: 'banner' | 'rectangle' | 'leaderboard';
  adSlot?: string;
}

const ADSENSE_CLIENT_ID = 'ca-pub-6365789154212398';

export default function AdSpace({ size = 'banner', adSlot }: AdSpaceProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const isAdLoaded = useRef(false);

  const dimensions = {
    banner: 'h-24 md:h-32',
    rectangle: 'h-64',
    leaderboard: 'h-20 md:h-24',
  };

  useEffect(() => {
    if (adSlot && !isAdLoaded.current && typeof window !== 'undefined') {
      try {
        // @ts-expect-error AdSense global
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isAdLoaded.current = true;
      } catch {
        // AdSense not loaded yet
      }
    }
  }, [adSlot]);

  if (adSlot) {
    return (
      <div className={`${dimensions[size]} overflow-hidden`} ref={adRef}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: '100%' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Placeholder before AdSense approval
  return (
    <div
      className={`${dimensions[size]} bg-[#1e1e1e] border border-white/10 flex items-center justify-center rounded-lg overflow-hidden relative`}
    >
      <span className="text-white/20 text-xs font-bold tracking-widest uppercase">
        Advertisement
      </span>
    </div>
  );
}
