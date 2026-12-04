"use client";
import { useEffect, useRef } from "react";

const useTradingViewWidget = (
  scriptUrl: string,
  config: Record<string, unknown>,
  height = 600,
  lazy = false,
) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const loadWidget = () => {
      if (container.dataset.loaded) return;

      container.innerHTML = `
            <div
                class="tradingview-widget-container__widget"
                style="width: 100%; height: ${height}px;">
            </div>
        `;

      const script = document.createElement("script");

      script.src = scriptUrl;
      script.async = true;
      script.innerHTML = JSON.stringify(config);

      container.appendChild(script);
      container.dataset.loaded = "true";
    };

    let observer: IntersectionObserver | undefined;

    if (lazy && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadWidget();
            observer?.disconnect();
          }
        },
        {
          rootMargin: "200px",
        },
      );

      observer.observe(container);
    } else {
      loadWidget();
    }

    return () => {
      observer?.disconnect();
      container.innerHTML = "";
      delete container.dataset.loaded;
    };
  }, [scriptUrl, config, height, lazy]);

  return containerRef;
};
export default useTradingViewWidget;