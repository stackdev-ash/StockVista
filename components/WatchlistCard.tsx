import Link from "next/link";
import Image from "next/image";
import WatchlistButton from "./WatchlistButton";

export default function WatchlistCard({ watchlist }: { watchlist: any[] }) {
  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">
          Your Watchlist
        </h2>
        <Link
          href="/watchlist"
          className="text-sm text-gray-400 hover:text-white shrink-0"
        >
          View all
        </Link>
      </div>

      <div className="h-112.5 rounded-xl border border-[#2A2A2A] bg-gray-800 p-3 sm:p-5 overflow-y-auto mt-5">
        {watchlist.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <p className="text-center text-gray-400 text-lg">
              No stocks in watchlist
            </p>

            <Link
              href="/watchlist"
              className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-all duration-200"
            >
              Add Stocks
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {watchlist.slice(0, 6).map((stock) => (
              <Link
                key={stock.symbol}
                href={`/stocks/${stock.symbol}`}
                className="min-w-0 rounded-lg border border-[#2A2A2A] p-2 sm:p-4 hover:bg-[#1A1A1A] transition"
              >
                <div className="flex items-start justify-between gap-1 mb-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 mb-3">
                    {stock.logo && (
                      <Image
                        src={stock.logo}
                        alt={stock.company}
                        width={40}
                        height={40}
                        unoptimized
                        className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-md bg-white p-1"
                      />
                    )}

                    <div className="min-w-0">
                      <div className="font-semibold text-white text-sm sm:text-base truncate">
                        {stock.symbol}
                      </div>

                      <div
                        className="text-xs sm:text-sm text-gray-400 truncate"
                        title={stock.company}
                      >
                        {stock.company}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <WatchlistButton
                      symbol={stock.symbol}
                      company={stock.company}
                      isInWatchlist={true}
                      type="icon"
                    />
                  </div>
                </div>

                <div className="mt-3 text-white">{stock.priceFormatted}</div>

                <div
                  className={`text-sm ${
                    stock.changePercent >= 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stock.changeFormatted}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
