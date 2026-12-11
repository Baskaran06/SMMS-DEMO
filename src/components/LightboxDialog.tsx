import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from './icons';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxDialogProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function LightboxDialog({ items, activeIndex, onClose, onSelect }: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    const handleClick = (event: MouseEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && event.target === dialog) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onSelect]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={current ? current.title : 'Image viewer'}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="smms-dialog m-auto w-[min(64rem,94vw)] max-h-[92dvh] rounded-xl bg-[#061A3D] text-white border border-[#E5A11A]/25 p-0 overflow-hidden shadow-2xl"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">{current.title}</h2>
              {current.subtitle && <p className="text-xs text-white/65">{current.subtitle}</p>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-num text-white/65">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close image preview"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative bg-black/75 flex items-center justify-center p-4 sm:p-6">
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[72dvh] w-auto object-contain rounded-lg"
            />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 p-2.5 rounded-full bg-[#061A3D]/85 border border-[#E5A11A]/35 text-white hover:bg-[#0C357A] cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelect((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 p-2.5 rounded-full bg-[#061A3D]/85 border border-[#E5A11A]/35 text-white hover:bg-[#0C357A] cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
