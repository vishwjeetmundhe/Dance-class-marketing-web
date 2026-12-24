import { useEffect, useRef, useState } from 'react';

interface ScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

type RevealCallback = () => void;

interface SharedObserverEntry {
  observer: IntersectionObserver;
  callbacks: WeakMap<Element, RevealCallback>;
  count: number;
}

// Pool IntersectionObservers by configuration so ~24 reveal cards share 2 observers instead of 24.
const observerPool = new Map<string, SharedObserverEntry>();

function observeReveal(
  element: Element,
  threshold: number,
  rootMargin: string,
  onVisible: RevealCallback
): () => void {
  const key = `${threshold}|${rootMargin}`;
  let entry = observerPool.get(key);

  if (!entry) {
    const callbacks = new WeakMap<Element, RevealCallback>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          if (item.isIntersecting) {
            const cb = callbacks.get(item.target);
            callbacks.delete(item.target);
            observer.unobserve(item.target);
            if (cb) cb();
          }
        }
      },
      { threshold, rootMargin }
    );
    entry = { observer, callbacks, count: 0 };
    observerPool.set(key, entry);
  }

  entry.callbacks.set(element, onVisible);
  entry.observer.observe(element);
  entry.count += 1;

  return () => {
    const current = observerPool.get(key);
    if (!current) return;
    current.callbacks.delete(element);
    current.observer.unobserve(element);
    current.count -= 1;
    if (current.count <= 0) {
      current.observer.disconnect();
      observerPool.delete(key);
    }
  };
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const { threshold = 0.12, rootMargin = '0px 0px -48px 0px' } = options;
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    return observeReveal(node, threshold, rootMargin, () => {
      setIsVisible(true);
    });
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}
