import React from 'react';
import { OverviewAnalytics } from '@/types/analytics';
import { KPICard } from './KPICard';
import { CardSkeleton } from '@/components/ui/Skeleton';
import { formatINR } from '@/utils/currency';

interface KPIGridProps {
  data: OverviewAnalytics | null;
  loading: boolean;
}

export const KPIGrid: React.FC<KPIGridProps> = ({ data, loading }) => {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        title="Total customers"
        value={formatNumber(data.customers)}
        delta={{ text: `${formatNumber(data.events)} events`, tone: 'neutral' }}
        subtitle={`${data.average_touchpoints.toFixed(1)} avg touches`}
      />

      <KPICard
        title="Customer sessions"
        value={formatNumber(data.sessions)}
        delta={{ text: `${data.unique_channels} channels`, tone: 'neutral' }}
        subtitle={`${(data.average_journey_duration_minutes / 60).toFixed(1)} hrs avg duration`}
      />

      <KPICard
        title="Conversions"
        value={formatNumber(data.conversions)}
        delta={{ text: `${(data.conversion_rate * 100).toFixed(1)}% rate`, tone: 'positive' }}
        subtitle={`${formatNumber(data.customers - data.conversions)} dropped`}
      />

      <KPICard
        title="Conversion revenue"
        value={formatINR(data.total_revenue)}
        delta={{ text: `AOV ${formatINR(data.average_order_value)}`, tone: 'neutral' }}
        accent={true}
      />
    </div>
  );
};
