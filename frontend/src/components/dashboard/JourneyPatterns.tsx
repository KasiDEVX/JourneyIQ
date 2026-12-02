import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { JourneyPattern } from '@/types/analytics';
import { getJourneyPatterns } from '@/services/api';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatINR } from '@/utils/currency';

interface JourneyPatternsProps {
  initialData?: JourneyPattern[];
  limit?: number;
  showControls?: boolean;
}

export const JourneyPatterns: React.FC<JourneyPatternsProps> = ({
  initialData,
  limit = 10,
}) => {
  const [data, setData] = useState<JourneyPattern[]>(initialData || []);
  const [loading, setLoading] = useState(initialData ? false : true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatterns = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getJourneyPatterns(limit);
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Failed to load journey patterns');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialData) {
      fetchPatterns();
    }
  }, [initialData, limit]);

  useEffect(() => {
    const onRefresh = () => fetchPatterns();
    window.addEventListener('journeyiq:refresh', onRefresh);
    return () => window.removeEventListener('journeyiq:refresh', onRefresh);
  }, []);

  return (
    <section className="card-soft p-6 space-y-4">
      {/* Section Header */}
      <div className="border-b border-[#171717]/[0.08] pb-4">
        <h2 className="text-base font-medium text-[#171717]">
          Top customer journeys
        </h2>
        <p className="text-[13px] text-[#737373] mt-0.5">
          Most frequent multi-touch sequences from acquisition to checkout
        </p>
      </div>

      {/* List of Patterns */}
      {loading ? (
        <div className="space-y-2 pt-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 text-center text-[13px] text-[#dc2626] bg-[#dc2626]/5 rounded-lg border border-[#dc2626]/20">
          {error}
        </div>
      ) : data.length === 0 ? (
        <div className="p-8 text-center text-[13px] text-[#737373]">
          No customer journeys recorded yet
        </div>
      ) : (
        <div className="divide-y divide-[#171717]/[0.06]">
          {data.map((pattern, idx) => {
            const convPct = (pattern.conversion_rate * 100).toFixed(1);
            return (
              <div
                key={idx}
                className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                {/* Left: Route sequence */}
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#737373]">
                    <span>#{idx + 1}</span>
                    <span className="text-[#d4d4d8]">·</span>
                    <span>{pattern.average_touchpoints.toFixed(0)} touchpoints</span>
                  </div>

                  <div className="flex items-center flex-wrap gap-1.5">
                    {pattern.path.length === 0 ? (
                      <span className="px-2 py-0.5 rounded-md text-xs text-[#737373] bg-[#f4f4f5] border border-[#171717]/[0.08]">
                        Direct / no marketing touchpoint
                      </span>
                    ) : (
                      pattern.path.map((ch, chIdx) => (
                        <React.Fragment key={chIdx}>
                          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#f4f4f5] text-[#171717] border border-[#171717]/[0.08]">
                            {ch}
                          </span>
                          {chIdx < pattern.path.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#a1a1aa] shrink-0" strokeWidth={1.5} />
                          )}
                        </React.Fragment>
                      ))
                    )}
                  </div>
                </div>

                {/* Right: Tabular Metrics */}
                <div className="flex items-center gap-5 shrink-0 font-mono tabular-nums">
                  <div className="text-left sm:text-right">
                    <div className="text-[11px] font-sans text-[#737373]">Volume</div>
                    <div className="text-xs font-medium text-[#171717]">
                      {pattern.customers}
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-[11px] font-sans text-[#737373]">Conv. rate</div>
                    <div
                      className={`text-xs font-medium ${
                        pattern.conversions > 0 ? 'text-[#15803d]' : 'text-[#737373]'
                      }`}
                    >
                      {convPct}%
                    </div>
                  </div>

                  <div className="text-left sm:text-right min-w-[76px]">
                    <div className="text-[11px] font-sans text-[#737373]">Revenue</div>
                    <div className="text-xs font-medium text-[#171717]">
                      {formatINR(pattern.revenue)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
