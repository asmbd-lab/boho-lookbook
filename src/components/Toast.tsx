import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 px-4"
    >
      <div className="animate-fade-soft flex items-center gap-2.5 border border-[#D8C3A5]/30 bg-[#181512]/92 px-5 py-3 shadow-2xl backdrop-blur-md">
        <Check className="h-3.5 w-3.5 text-[#D8C3A5]" strokeWidth={1.8} />
        <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9] whitespace-nowrap">
          {message}
        </span>
      </div>
    </div>
  );
}
