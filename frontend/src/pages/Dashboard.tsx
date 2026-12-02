import React, { useState, useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { OverviewAnalytics } from '@/types/analytics';
import { getOverview } from '@/services/api';
import { KPIGrid } from '@/components/dashboard/KPIGrid';
import { AttributionPanel } from '@/components/dashboard/AttributionPanel';
import { ChannelPerformance } from '@/components/dashboard/ChannelPerformance';
import { JourneyPatterns } from '@/components/dashboard/JourneyPatterns';
import { CustomerJourneyFlow } from '@/components/dashboard/CustomerJourneyFlow';
import { Button } from '@/components/ui/Button';

export const Dashboard: React.FC = () => {
  const [overview, setOverview] = useState<OverviewAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverviewData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getOverview();
      setOverview(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to JourneyIQ analytics service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverviewData();
  }, []);

  useEffect(() => {
    const onRefresh = () => fetchOverviewData();
    window.addEventListener('journeyiq:refresh', onRefresh);
    return () => window.removeEventListener('journeyiq:refresh', onRefresh);
  }, []);

  return (
    <div className="space-y-6">
      {error && !overview && (
        <div className="card-soft p-4 bg-[#d97706]/5 border-[#d97706]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#92400e]">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#d97706] shrink-0" strokeWidth={1.5} />
            <div>
              <span className="font-medium">System status:</span>{' '}
              {error.includes('500') || error.includes('status')
                ? 'Backend database is offline. Live cohort data will populate once the database is started.'
                : error}
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={fetchOverviewData}
            icon={<RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />}
          >
            Retry
          </Button>
        </div>
      )}

      <KPIGrid data={overview} loading={loading && !error} />

      <AttributionPanel />

      <CustomerJourneyFlow compact={true} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7">
          <ChannelPerformance />
        </div>
        <div className="xl:col-span-5">
          <JourneyPatterns limit={6} />
        </div>
      </div>
    </div>
  );
};
