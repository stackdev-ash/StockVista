"use client";

import React, { memo } from "react";
import useTradingViewWidget from "@/hooks/useTradingViewWidget";
import { cn } from "@/lib/utils";

interface TradingViewWidgetProps {
  title?: string;
  scriptUrl: string;
  config: Record<string, unknown>;
  height?: number;
  className?: string;
  lazy?: boolean;
}

const TradingViewWidget = ({
  title,
  scriptUrl,
  config,
  height = 600,
  className,
  lazy = false,
}: TradingViewWidgetProps) => {
  const configuredHeight = Number(config.height);

  const reservedHeight =
    Number.isFinite(configuredHeight) && configuredHeight > 0
      ? configuredHeight
      : height;

  const containerRef = useTradingViewWidget(
    scriptUrl,
    config,
    reservedHeight,
    lazy,
  );

  return (
    <div className="w-full">
      {title && (
        <h3 className="font-semibold text-2xl text-gray-100 mb-5">{title}</h3>
      )}
      <div
        className={cn("tradingview-widget-container", className)}
        ref={containerRef}
        style={{ minHeight: reservedHeight }}
      >
        <div
          className="tradingview-widget-container__widget"
          style={{ height: reservedHeight, width: "100%" }}
        />
      </div>
    </div>
  );
};

export default memo(TradingViewWidget);