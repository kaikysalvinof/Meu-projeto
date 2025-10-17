import { useEffect } from 'react';

export const useRevealOnScroll = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-reveal')?.includes('delay')
              ? parseFloat(entry.target.getAttribute('data-reveal')!.split(':')[1]) * 1000
              : 0;
            
            setTimeout(() => {
              entry.target.classList.add('show');
            }, delay);
            
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};
