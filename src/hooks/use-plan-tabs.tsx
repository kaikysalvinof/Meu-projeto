import { useEffect, useRef } from 'react';

export const usePlanTabs = (activeTab: string) => {
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tabsContainer = tabsContainerRef.current;
    if (!tabsContainer) return;

    const activeButton = tabsContainer.querySelector(`[data-tab="${activeTab}"]`) as HTMLElement;
    if (!activeButton) return;

    const left = activeButton.offsetLeft;
    const width = activeButton.offsetWidth;
    
    tabsContainer.style.setProperty('--highlight-left', `${left}px`);
    tabsContainer.style.setProperty('--highlight-width', `${width}px`);
  }, [activeTab]);

  return tabsContainerRef;
};
