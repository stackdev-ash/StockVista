import TradingViewWidget from "../../../../components/TradingViewWidget";
import WatchlistButton from "../../../../components/WatchlistButton";
import { WatchlistItem } from "@/database/models/watchlist.model";
import { getStocksDetails } from "@/lib/actions/finnhub.actions";
import { getUserWatchlist } from "@/lib/actions/watchlist.actions";
import {
  SYMBOL_INFO_WIDGET_CONFIG,
  CANDLE_CHART_WIDGET_CONFIG,
  TECHNICAL_ANALYSIS_WIDGET_CONFIG,
  COMPANY_PROFILE_WIDGET_CONFIG,
  COMPANY_FINANCIALS_WIDGET_CONFIG,
} from "../../../../lib/constants";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/nextauth/auth";
import Link from "next/link";

export default async function StockDetails({ params }: StockDetailsPageProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/sign-in");
  }
  const { symbol } = await params;
  const normalizedSymbol = symbol.toUpperCase();

  const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

  const [stockData, watchlist] = await Promise.all([
    getStocksDetails(normalizedSymbol),
    getUserWatchlist(),
  ]);

  if (!stockData) notFound();

  const isInWatchlist = watchlist.some(
    (item: WatchlistItem) => item.symbol === normalizedSymbol,
  );

  const widgetSymbol = stockData.tradingViewSymbol || stockData.symbol;
  const headingStyle = "mb-3 text-base font-semibold text-gray-100";

  return (
    <div className="mx-auto w-full min-w-0 max-w-400 space-y-5 md:space-y-6">
      {/* Page header */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/"
            className="text-gray-400 transition-colors hover:text-white"
          >
            ← Dashboard
          </Link>

          <span className="text-gray-600">/</span>

          <h1 className="font-semibold text-white">{stockData.symbol}</h1>
        </div>

        <div className="w-full sm:w-60 lg:w-72">
          <WatchlistButton
            symbol={stockData.symbol}
            company={stockData.company}
            isInWatchlist={isInWatchlist}
          />
        </div>
      </header>

      {/* Stock overview */}
      <section id="overview" className="min-w-0 scroll-mt-24">
        <TradingViewWidget
          scriptUrl={`${scriptUrl}symbol-info.js`}
          config={SYMBOL_INFO_WIDGET_CONFIG(widgetSymbol)}
        />
      </section>

      {/* Section navigation */}
      <nav
        aria-label="Stock sections"
        className="flex gap-5 overflow-x-auto border-b border-neutral-800 text-sm font-medium text-gray-400 sm:gap-8"
      >
        <a
          href="#price-chart"
          className="shrink-0 pb-3 transition-colors hover:text-white"
        >
          Price chart
        </a>

        {stockData.tradingViewSymbol && (
          <a
            href="#technicals"
            className="shrink-0 pb-3 transition-colors hover:text-white"
          >
            Technicals
          </a>
        )}

        <a
          href="#company"
          className="shrink-0 pb-3 transition-colors hover:text-white"
        >
          Company
        </a>

        <a
          href="#financials"
          className="shrink-0 pb-3 transition-colors hover:text-white"
        >
          Financials
        </a>
      </nav>

      {/* Advanced price chart */}
      <section
        id="price-chart"
        aria-label="Price chart"
        className="min-w-0 scroll-mt-24 overflow-hidden rounded-lg"
      >
        <TradingViewWidget
          scriptUrl={`${scriptUrl}advanced-chart.js`}
          config={CANDLE_CHART_WIDGET_CONFIG(widgetSymbol)}
          className="custom-chart"
        />
      </section>

      {/* Technical analysis and company profile */}
      <section className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {stockData.tradingViewSymbol && (
          <div id="technicals" className="min-w-0 scroll-mt-24 lg:col-span-4">
            <h2 className={headingStyle}>Technical analysis</h2>

            <TradingViewWidget
              scriptUrl={`${scriptUrl}technical-analysis.js`}
              config={TECHNICAL_ANALYSIS_WIDGET_CONFIG(widgetSymbol)}
            />
          </div>
        )}

        <div
          id="company"
          className={`min-w-0 scroll-mt-24 ${
            stockData.tradingViewSymbol ? "lg:col-span-8" : "lg:col-span-12"
          }`}
        >
          <h2 className={headingStyle}>Company profile</h2>

          <TradingViewWidget
            scriptUrl={`${scriptUrl}symbol-profile.js`}
            config={COMPANY_PROFILE_WIDGET_CONFIG(widgetSymbol)}
          />
        </div>
      </section>

      {/* Financial overview */}
      <section id="financials" className="min-w-0 scroll-mt-24">
        <h2 className={headingStyle}>Financial overview</h2>

        <TradingViewWidget
          scriptUrl={`${scriptUrl}financials.js`}
          config={COMPANY_FINANCIALS_WIDGET_CONFIG(widgetSymbol)}
        />
      </section>
    </div>
  );
}
