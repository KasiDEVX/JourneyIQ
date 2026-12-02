import React, { useState, useEffect } from 'react';
import {
  ArrowUpDown,
  Search,
  Share2,
  Mail,
  Video,
  Send,
  MessageSquare,
  Globe,
  Radio,
} from 'lucide-react';
import { ChannelAnalytics } from '@/types/analytics';
import { getChannels } from '@/services/api';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatINR } from '@/utils/currency';

interface ChannelPerformanceProps {
  initialData?: ChannelAnalytics[];
  loading?: boolean;
}

type SortField = 'revenue' | 'customers' | 'sessions' | 'conversions' | 'conversion_rate';

export const ChannelPerformance: React.FC<ChannelPerformanceProps> = ({
  initialData,
  loading: parentLoading,
}) => {
  const [data, setData] = useState<ChannelAnalytics[]>(initialData || []);
  const [internalLoading, setInternalLoading] = useState(!initialData || initialData.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>('revenue');
  const [sortAsc, setSortAsc] = useState(false);

  const fetchChannels = async () => {
    setInternalLoading(true);
    setError(null);
    try {
      const res = await getChannels();
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch channel performance');
    } finally {
      setInternalLoading(false);
    }
  };

  useEffect(() => {
    if (initialData !== undefined) {
      setData(initialData);
    } else {
      fetchChannels();
    }
  }, [initialData]);

  useEffect(() => {
    const onRefresh = () => fetchChannels();
    window.addEventListener('journeyiq:refresh', onRefresh);
    return () => window.removeEventListener('journeyiq:refresh', onRefresh);
  }, []);

  const isLoading = parentLoading !== undefined ? parentLoading : internalLoading;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const factor = sortAsc ? 1 : -1;
    return (a[sortField] - b[sortField]) * factor;
  });

  const getChannelIcon = (channel: string) => {
    const ch = channel.toLowerCase();
    const cls = 'w-4 h-4 text-[#737373] shrink-0';
    if (ch.includes('google search') || ch.includes('organic search')) return <Search className={cls} strokeWidth={1.5} />;
    if (ch.includes('instagram') || ch.includes('facebook')) return <Share2 className={cls} strokeWidth={1.5} />;
    if (ch.includes('youtube')) return <Video className={cls} strokeWidth={1.5} />;
    if (ch.includes('email')) return <Mail className={cls} strokeWidth={1.5} />;
    if (ch.includes('sms')) return <MessageSquare className={cls} strokeWidth={1.5} />;
    if (ch.includes('direct')) return <Globe className={cls} strokeWidth={1.5} />;
    if (ch.includes('referral')) return <Send className={cls} strokeWidth={1.5} />;
    return <Radio className={cls} strokeWidth={1.5} />;
  };

  return (
    <section className="card-soft p-6 space-y-4">
      {/* Header */}
      <div className="flex items-baseline justify-between gap-2 border-b border-[#171717]/[0.08] pb-4">
        <div>
          <h2 className="text-base font-medium text-[#171717]">
            Channel performance
          </h2>
          <p className="text-[13px] text-[#737373] mt-0.5">
            Cross-channel acquisition, conversion, and revenue metrics
          </p>
        </div>
        <span className="text-xs font-mono tabular-nums text-[#737373] shrink-0">
          {data.length} channels
        </span>
      </div>

      {/* Table Content */}
      {isLoading && data.length === 0 ? (
        <div className="space-y-2 pt-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 text-center text-[13px] text-[#dc2626] bg-[#dc2626]/5 rounded-lg border border-[#dc2626]/20">
          {error}
        </div>
      ) : data.length === 0 ? (
        <div className="p-8 text-center text-[13px] text-[#737373]">
          No channel metrics recorded yet
        </div>
      ) : (
        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#171717]/[0.08] text-xs font-medium text-[#737373] select-none">
                <th className="py-2.5 pr-3">Channel</th>
                <th
                  className="py-2.5 px-3 text-right cursor-pointer hover:text-[#171717] transition-colors"
                  onClick={() => handleSort('customers')}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Customers <ArrowUpDown className="w-3 h-3" strokeWidth={1.5} />
                  </span>
                </th>
                <th
                  className="py-2.5 px-3 text-right cursor-pointer hover:text-[#171717] transition-colors"
                  onClick={() => handleSort('sessions')}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Sessions <ArrowUpDown className="w-3 h-3" strokeWidth={1.5} />
                  </span>
                </th>
                <th
                  className="py-2.5 px-3 text-right cursor-pointer hover:text-[#171717] transition-colors"
                  onClick={() => handleSort('conversions')}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Conversions <ArrowUpDown className="w-3 h-3" strokeWidth={1.5} />
                  </span>
                </th>
                <th
                  className="py-2.5 px-3 text-right cursor-pointer hover:text-[#171717] transition-colors"
                  onClick={() => handleSort('conversion_rate')}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Conv. rate <ArrowUpDown className="w-3 h-3" strokeWidth={1.5} />
                  </span>
                </th>
                <th
                  className="py-2.5 pl-3 text-right cursor-pointer hover:text-[#171717] transition-colors"
                  onClick={() => handleSort('revenue')}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Revenue <ArrowUpDown className="w-3 h-3" strokeWidth={1.5} />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171717]/[0.06] text-[13px]">
              {sortedData.map((item) => {
                const convRatePct = (item.conversion_rate * 100).toFixed(1);

                return (
                  <tr
                    key={item.channel}
                    className="hover:bg-[#fafafa] transition-colors duration-150"
                  >
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        {getChannelIcon(item.channel)}
                        <span className="font-medium text-[#171717]">
                          {item.channel}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#525252]">
                      {item.customers.toLocaleString()}
                    </td>

                    <td className="py-3 px-3 text-right font-mono tabular-nums text-[#737373]">
                      {item.sessions.toLocaleString()}
                    </td>

                    <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-[#171717]">
                      {item.conversions}
                    </td>

                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      <span
                        className={
                          item.conversions > 0
                            ? 'text-[#15803d] font-medium'
                            : 'text-[#737373]'
                        }
                      >
                        {convRatePct}%
                      </span>
                    </td>

                    <td className="py-3 pl-3 text-right font-mono tabular-nums font-medium text-[#171717]">
                      {formatINR(item.revenue)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
