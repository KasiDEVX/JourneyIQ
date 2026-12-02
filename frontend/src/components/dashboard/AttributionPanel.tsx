import React, { useState, useEffect } from 'react';
import {
  AttributionAnalytics,
  AttributionModelType,
} from '@/types/analytics';
import { getAttribution } from '@/services/api';
import { AttributionChart } from '@/components/charts/AttributionChart';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatINR } from '@/utils/currency';

const MODELS: { key: AttributionModelType; label: string; desc: string }[] = [
  { key: 'linear', label: 'Linear', desc: 'Equal credit across all path touchpoints' },
  { key: 'markov', label: 'Markov', desc: 'Algorithmic incremental removal effect' },
  { key: 'position_based', label: 'Position-based', desc: '40% first, 40% last, 20% middle nurturing' },
  { key: 'time_decay', label: 'Time decay', desc: 'Exponential half-life recency weighting' },
  { key: 'first_touch', label: 'First touch', desc: '100% credit to discovery channel' },
  { key: 'last_touch', label: 'Last touch', desc: '100% credit to conversion closer' },
];

export const AttributionPanel: React.FC = () => {
  const [activeModel, setActiveModel] = useState<AttributionModelType>('linear');
  const [viewMode, setViewMode] = useState<'revenue' | 'credit'>('revenue');
  const [data, setData] = useState<AttributionAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAttributionData = async (model: AttributionModelType) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAttribution(model);
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Failed to load attribution results');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttributionData(activeModel);
  }, [activeModel]);

  useEffect(() => {
    const onRefresh = () => fetchAttributionData(activeModel);
    window.addEventListener('journeyiq:refresh', onRefresh);
    return () => window.removeEventListener('journeyiq:refresh', onRefresh);
  }, [activeModel]);

  const activeModelMeta = MODELS.find((m) => m.key === activeModel);

  return (
    <section className="card-soft p-6 space-y-5">
      {/* Header & View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#171717]/[0.08] pb-4">
        <div>
          <h2 className="text-base font-medium text-[#171717]">
            Attribution intelligence
          </h2>
          <p className="text-[13px] text-[#737373] mt-0.5">
            How attribution models distribute conversion revenue across channels
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-[#f4f4f5] rounded-lg border border-[#171717]/[0.08] self-start sm:self-auto">
          <button
            onClick={() => setViewMode('revenue')}
            className={`h-7 px-3 rounded-md text-xs font-medium transition-colors duration-150 ${
              viewMode === 'revenue'
                ? 'bg-white text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                : 'text-[#737373] hover:text-[#171717]'
            }`}
          >
            Attributed revenue
          </button>
          <button
            onClick={() => setViewMode('credit')}
            className={`h-7 px-3 rounded-md text-xs font-medium transition-colors duration-150 ${
              viewMode === 'credit'
                ? 'bg-white text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                : 'text-[#737373] hover:text-[#171717]'
            }`}
          >
            Credit share
          </button>
        </div>
      </div>

      {/* Model Selector & Meta */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {MODELS.map((model) => {
            const isActive = activeModel === model.key;
            return (
              <button
                key={model.key}
                onClick={() => setActiveModel(model.key)}
                className={`h-8 px-3 rounded-lg text-[13px] font-medium shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#171717] text-white'
                    : 'bg-white text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717] border border-[#171717]/[0.08]'
                }`}
              >
                {model.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#737373] shrink-0">
          <span className="hidden xl:inline">{activeModelMeta?.desc}</span>
          <span className="hidden xl:inline text-[#d4d4d8]">·</span>
          <span className="tabular-nums">
            Total attributed{' '}
            <span className="font-mono font-medium text-[#171717]">
              {data ? formatINR(data.total_revenue) : '₹0.00'}
            </span>
          </span>
        </div>
      </div>

      {/* Chart & Channel Breakdown */}
      {loading ? (
        <div className="pt-2">
          <Skeleton className="h-72 w-full rounded-lg" />
        </div>
      ) : error ? (
        <div className="p-6 text-center bg-[#dc2626]/5 rounded-lg border border-[#dc2626]/20 text-[13px] text-[#dc2626]">
          {error}
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Horizontal Chart */}
          <div className="lg:col-span-8 bg-[#fafafa] p-4 rounded-lg border border-[#171717]/[0.06]">
            <AttributionChart
              channels={data.channels}
              mode={viewMode}
              totalRevenue={data.total_revenue}
            />
          </div>

          {/* Side Ranking List */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between text-xs font-medium text-[#737373] pb-2 border-b border-[#171717]/[0.08]">
              <span>Channel contribution</span>
              <span>Share</span>
            </div>
            <div className="divide-y divide-[#171717]/[0.06] max-h-80 overflow-y-auto">
              {data.channels.map((ch, idx) => {
                const percentage = (ch.credit * 100).toFixed(1);
                return (
                  <div
                    key={ch.channel}
                    className="py-2.5 flex items-center justify-between gap-3 text-[13px]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="w-4 text-xs font-mono tabular-nums text-[#737373] shrink-0">
                          {idx + 1}
                        </span>
                        <span className="font-medium text-[#171717] truncate">
                          {ch.channel}
                        </span>
                      </div>
                      <div className="w-full bg-[#f4f4f5] h-1 rounded-sm mt-1.5 ml-6 max-w-[calc(100%-1.5rem)] overflow-hidden">
                        <div
                          className={idx === 0 ? 'bg-[#e54d1e] h-full' : 'bg-[#a1a1a6] h-full'}
                          style={{ width: `${Math.min(100, Math.max(4, ch.credit * 100))}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-mono tabular-nums">
                      <div className="text-xs font-medium text-[#171717]">
                        {formatINR(ch.attributed_revenue)}
                      </div>
                      <div className="text-[11px] text-[#737373]">
                        {percentage}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
