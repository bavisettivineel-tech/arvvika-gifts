import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[color:var(--color-cream)] flex flex-col items-center justify-center animate-[fade-out_0.5s_ease-out_2.5s_both]">
      <div className="animate-[scale-fade-in_1s_ease-out_both]">
        <Logo variant="dark" />
      </div>
      <div 
        className="h-[1px] bg-[color:var(--color-gold)] mt-6 mb-5 animate-[expand-width_1s_ease-out_0.5s_both]" 
      />
      <div className="font-serif-italic text-[color:var(--color-text-muted)] animate-[fade-in_0.4s_ease-out_0.8s_both]">
        Where Every Gift Tells Your Story
      </div>
      <div className="absolute bottom-12 w-48 h-1 bg-[color:var(--color-rose-pale)] overflow-hidden rounded-full">
        <div className="h-full bg-[color:var(--color-rose)] animate-[loading-bar_2.5s_ease-out_both]" />
      </div>
    </div>
  );
}
