import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  RefreshCw,
  AlertCircle,
  Activity,
  TrendingUp,
  Repeat,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { JourneyFlowResponse, ConversionFilter } from '@/types/analytics';
import { getJourneyFlow } from '@/services/api';
import { JourneyFlowGraph } from '@/components/journey-flow/JourneyFlowGraph';
import { JourneyFlowControls } from '@/components/journey-flow/JourneyFlowControls';
import { JourneyFlowBreakdown } from '@/components/journey-flow/JourneyFlowBreakdown';
import { Skeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';

const GRAPH_WIDTH = 960;

interface Props {
  compact?: boolean;
}

export const CustomerJourneyFlow: React.FC<Props> = ({ compact = false }) => {
  const [data, setData] = useState<JourneyFlowResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [conversion, setConversion] = useState<ConversionFilter>('all');
  const [limit, setLimit] = useState<number>(compact ? 500 : 1000);
  const [viewMode, setViewMode] = useState<'graph' | 'breakdown'>('graph');

  const fetchFlow = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getJourneyFlow(conversion, limit);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to load journey flow data.');
    } finally {
      setLoading(false);
    }
  }, [conversion, limit]);

  useEffect(() => {
    fetchFlow();
  }, [fetchFlow]);

  const insights = useMemo(() => {
    if (!data || data.links.length === 0) return null;

    const entryLinks = data.links
      .filter((l) => l.source === '__START__')
      .sort((a, b) => b.value - a.value);
    const topEntry = entryLinks[0];
    const topEntryShare =
      topEntry && data.total_journeys > 0
        ? ((topEntry.value / data.total_journeys) * 100).toFixed(0)
        : null;

    const bridgeLinks = data.links
      .filter((l) => l.source !== '__START__' && l.target !== '__CONVERSION__')
      .sort((a, b) => b.value - a.value);
    const topBridge = bridgeLinks[0];

    const convLinks = data.links
      .filter((l) => l.target === '__CONVERSION__')
      .sort((a, b) => b.value - a.value);
    const topCloser = convLinks[0];
    const topCloserShare =
      topCloser && data.converted_journeys > 0
        ? ((topCloser.value / data.converted_journeys) * 100).toFixed(0)
        : null;

    const convRate =
      data.total_journeys > 0
        ? ((data.converted_journeys / data.total_journeys) * 100).toFixed(1)
        : '0.0';

    return {
      topEntry,
      topEntryShare,
      topBridge,
      topCloser,
      topCloserShare,
      convRate,
    };
  }, [data]);

  return (
    <section className="card-soft p-6 space-y-5" aria-labelledby="journey-flow-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#171717]/[0.08]">
        <div>
          <h2
            id="journey-flow-heading"
            className="text-base font-medium text-[#171717]"
          >
            {compact ? 'Customer progression network' : 'Interactive journey flow'}
          </h2>
          <p className="text-[13px] text-[#737373] mt-0.5">
            {compact
              ? 'Multi-touch channel paths reconstructed across customer trajectories'
              : 'How prospects transition between discovery channels, intermediate touchpoints, and conversion'}
          </p>
        </div>

        {compact ? (
          <div className="flex items-center gap-4">
            {data && !loading && (
              <span className="hidden sm:inline-block text-xs font-mono tabular-nums text-[#737373]">
                <span className="font-medium text-[#171717]">{data.total_journeys}</span> journeys
                <span className="mx-1.5 text-[#d4d4d8]">·</span>
                <span className="font-medium text-[#15803d]">{data.converted_journeys}</span> conversions
              </span>
            )}
            <Link
              to="/journeys"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#171717] hover:bg-[#2a2a2c] text-white text-xs font-medium transition-colors duration-150 shrink-0"
              aria-label="View full interactive journey network on Journeys page"
            >
              <span>Explore network</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        ) : (
          data && !loading && (
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#737373] self-start sm:self-auto">
              <span>
                <span className="font-medium text-[#171717]">{data.nodes.length}</span> channels
              </span>
              <span className="text-[#d4d4d8]">·</span>
              <span className="text-[#15803d] font-medium">
                {data.converted_journeys} converted ({insights?.convRate}%)
              </span>
            </div>
          )
        )}
      </div>

      {/* Filter and Mode Controls */}
      {compact ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-1 bg-[#f4f4f5] rounded-lg border border-[#171717]/[0.08]">
            {(['all', 'converted', 'non_converted'] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setConversion(opt)}
                disabled={loading}
                aria-pressed={conversion === opt}
                className={`h-7 px-3 rounded-md font-medium text-xs transition-colors duration-150 ${
                  conversion === opt
                    ? 'bg-white text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                    : 'text-[#737373] hover:text-[#171717]'
                }`}
              >
                {opt === 'all' ? 'All' : opt === 'converted' ? 'Converted' : 'Non-converted'}
              </button>
            ))}
          </div>
          <Link
            to="/journeys"
            className="text-xs font-medium text-[#525252] hover:text-[#171717] flex items-center gap-1 transition-colors duration-150"
          >
            <span>Advanced controls</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      ) : (
        <JourneyFlowControls
          conversion={conversion}
          limit={limit}
          viewMode={viewMode}
          onConversionChange={setConversion}
          onLimitChange={setLimit}
          onViewModeChange={setViewMode}
          totalJourneys={data?.total_journeys ?? 0}
          convertedJourneys={data?.converted_journeys ?? 0}
          nonConvertedJourneys={data?.non_converted_journeys ?? 0}
          loading={loading}
        />
      )}

      {/* Executive Key Takeaways Strip (Full mode only) */}
      {!compact && !loading && insights && (
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          role="region"
          aria-label="Key flow insights"
        >
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#fafafa] border border-[#171717]/[0.08]">
            <TrendingUp className="w-4 h-4 text-[#737373] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs text-[#737373]">Primary entry point</div>
              <div className="text-[13px] font-medium text-[#171717] truncate">
                {insights.topEntry?.target || 'None'}
                {insights.topEntryShare && (
                  <span className="ml-1.5 text-xs font-normal text-[#737373] font-mono tabular-nums">
                    ({insights.topEntryShare}%)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#fafafa] border border-[#171717]/[0.08]">
            <Repeat className="w-4 h-4 text-[#737373] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs text-[#737373]">Strongest multi-touch loop</div>
              <div className="text-[13px] font-medium text-[#171717] truncate">
                {insights.topBridge ? (
                  <span>
                    {insights.topBridge.source} → {insights.topBridge.target}
                  </span>
                ) : (
                  'Direct single-touch'
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#fafafa] border border-[#171717]/[0.08]">
            <Trophy className="w-4 h-4 text-[#737373] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs text-[#737373]">Top conversion closer</div>
              <div className="text-[13px] font-medium text-[#171717] truncate">
                {insights.topCloser?.source || 'In progress'}
                {insights.topCloserShare && (
                  <span className="ml-1.5 text-xs font-normal text-[#15803d] font-mono tabular-nums">
                    ({insights.topCloserShare}%)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Flow Content */}
      {loading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Loading journey flow">
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>
      ) : error ? (
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-[#d97706]/5 border border-[#d97706]/20 rounded-lg"
          role="alert"
        >
          <div className="flex items-center gap-2.5 text-xs text-[#92400e]">
            <AlertCircle className="w-4 h-4 text-[#d97706] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{error}</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={fetchFlow}
            icon={<RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />}
          >
            Retry
          </Button>
        </div>
      ) : !data || data.nodes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-2">
          <Activity className="w-5 h-5 text-[#a1a1aa]" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-[13px] text-[#737373]">No journeys match the selected filter criteria</p>
        </div>
      ) : viewMode === 'graph' ? (
        <div className="space-y-3">
          <div
            className="rounded-lg bg-[#fafafa] border border-[#171717]/[0.08] p-2 sm:p-4"
            role="region"
            aria-label="Interactive customer journey progression network map"
          >
            <JourneyFlowGraph data={data} width={GRAPH_WIDTH} compact={compact} />
          </div>

          {!compact && (
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#737373] px-1">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#171717]" />
                  <span>Entry node</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-white border border-[#d4d4d8]" />
                  <span>Marketing channel</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#16a34a]/15 border border-[#16a34a]" />
                  <span>Conversion goal</span>
                </span>
              </div>
              <span className="text-xs text-[#737373]">
                Ribbon thickness indicates journey volume · Hover channels or ribbons to inspect paths
              </span>
            </div>
          )}
        </div>
      ) : (
        <JourneyFlowBreakdown data={data} />
      )}
    </section>
  );
};
