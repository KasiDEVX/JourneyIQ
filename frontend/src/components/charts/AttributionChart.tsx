import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { AttributionChannel } from '@/types/analytics';
import { formatINR } from '@/utils/currency';

interface AttributionChartProps {
  channels: AttributionChannel[];
  mode: 'revenue' | 'credit';
  totalRevenue: number;
}

const formatCompactINR = (val: number) => {
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}k`;
  return `₹${val}`;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-[#0f0f10] text-[#ededed] px-3 py-2 rounded-lg shadow-float border border-[#ededed]/10 text-xs space-y-1">
        <p className="font-medium text-[#ededed]">{item.name}</p>
        <div className="flex items-center justify-between gap-4 text-[#a1a1a6]">
          <span>Attributed revenue</span>
          <span className="font-mono tabular-nums font-medium text-[#ededed]">
            {formatINR(item.revenue)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#a1a1a6]">
          <span>Credit share</span>
          <span className="font-mono tabular-nums text-[#e54d1e]">{item.credit}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export const AttributionChart: React.FC<AttributionChartProps> = ({
  channels,
  mode,
}) => {
  if (!channels || channels.length === 0) {
    return (
      <div className="h-72 flex items-center justify-center text-[13px] text-[#737373]">
        No channel attribution data available
      </div>
    );
  }

  const data = channels.map((c) => ({
    name: c.channel,
    value: mode === 'revenue' ? c.attributed_revenue : Number((c.credit * 100).toFixed(1)),
    revenue: c.attributed_revenue,
    credit: (c.credit * 100).toFixed(1),
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 8, right: 24, left: 16, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e4e4e7" />
          <XAxis
            type="number"
            tickFormatter={(val) => (mode === 'revenue' ? formatCompactINR(val) : `${val}%`)}
            stroke="#737373"
            fontSize={11}
            fontFamily="JetBrains Mono, monospace"
            tickLine={false}
            axisLine={{ stroke: '#e4e4e7' }}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke="#525252"
            fontSize={12}
            fontWeight={500}
            tickLine={false}
            axisLine={false}
            width={110}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(23, 23, 23, 0.03)' }} />
          <Bar
            dataKey="value"
            radius={[0, 4, 4, 0]}
            barSize={18}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  index === 0
                    ? '#e54d1e'
                    : index === 1
                    ? '#3f3f46'
                    : index === 2
                    ? '#52525b'
                    : '#71717a'
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
