import { useEffect, RefObject } from 'react';

const isExtensionEvent = (e: Event): boolean => {
  try {
    const target = e.target as HTMLElement;
    if (!target) return false;
    
    const isInExtension = target.closest('[data-extension]') || 
                          target.closest('[class*="extension"]') ||
                          target.closest('[id*="extension"]') ||
                          (typeof window !== 'undefined' && (
                            window.location.href.includes('chrome-extension://') ||
                            window.location.href.includes('moz-extension://')
                          ));
    
    return !!isInExtension;
  } catch {
    return false;
  }
};

export const useNoCopy = (ref: RefObject<HTMLElement>) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleCopy = (e: ClipboardEvent) => {
      try {
        if (!e || isExtensionEvent(e)) return;
        const target = e.target as HTMLElement;
        if (target && element.contains(target) && !target.closest('input, textarea, [contenteditable="true"]')) {
          e.preventDefault();
          e.stopPropagation();
        }
      } catch (err) {
      }
    };

    const handleCut = (e: ClipboardEvent) => {
      try {
        if (!e || isExtensionEvent(e)) return;
        const target = e.target as HTMLElement;
        if (target && element.contains(target) && !target.closest('input, textarea, [contenteditable="true"]')) {
          e.preventDefault();
          e.stopPropagation();
        }
      } catch (err) {
      }
    };

    const handleSelectStart = (e: Event) => {
      try {
        if (!e || isExtensionEvent(e)) return;
        const target = e.target as HTMLElement;
        if (target && element.contains(target)) {
          const isInput = target.tagName === 'INPUT' || 
                         target.tagName === 'TEXTAREA' || 
                         target.closest('input, textarea, [contenteditable="true"]');
          if (!isInput) {
            e.preventDefault();
            e.stopPropagation();
          }
        }
      } catch (err) {
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      try {
        if (!e || isExtensionEvent(e)) return;
        const target = e.target as HTMLElement;
        if (target && element.contains(target)) {
          const isInput = target.tagName === 'INPUT' || 
                         target.tagName === 'TEXTAREA' || 
                         target.closest('input, textarea, [contenteditable="true"]');
          if (!isInput) {
            e.preventDefault();
            e.stopPropagation();
          }
        }
      } catch (err) {
      }
    };

    const handleDragStart = (e: DragEvent) => {
      try {
        if (!e || isExtensionEvent(e)) return;
        const target = e.target as HTMLElement;
        if (target && element.contains(target) && !target.closest('input, textarea, [contenteditable="true"]')) {
          e.preventDefault();
          e.stopPropagation();
        }
      } catch (err) {
      }
    };

    element.addEventListener('copy', handleCopy, { capture: true, passive: false });
    element.addEventListener('cut', handleCut, { capture: true, passive: false });
    element.addEventListener('selectstart', handleSelectStart, { capture: true, passive: false });
    element.addEventListener('contextmenu', handleContextMenu, { capture: true, passive: false });
    element.addEventListener('dragstart', handleDragStart, { capture: true, passive: false });

    if (element.style) {
      element.style.userSelect = 'none';
      element.style.webkitUserSelect = 'none';
      if ('MozUserSelect' in element.style) {
        (element.style as any).MozUserSelect = 'none';
      }
      if ('msUserSelect' in element.style) {
        (element.style as any).msUserSelect = 'none';
      }
      if ('webkitTouchCallout' in element.style) {
        (element.style as any).webkitTouchCallout = 'none';
      }
    }

    return () => {
      try {
        element.removeEventListener('copy', handleCopy, { capture: true } as any);
        element.removeEventListener('cut', handleCut, { capture: true } as any);
        element.removeEventListener('selectstart', handleSelectStart, { capture: true } as any);
        element.removeEventListener('contextmenu', handleContextMenu, { capture: true } as any);
        element.removeEventListener('dragstart', handleDragStart, { capture: true } as any);
      } catch (err) {
      }
    };
  }, [ref]);
};
