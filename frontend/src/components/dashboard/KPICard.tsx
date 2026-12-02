import React from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  delta?: {
    text: string;
    tone?: 'positive' | 'negative' | 'accent' | 'neutral';
  };
  accent?: boolean;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  subtitle,
  delta,
  accent = false,
}) => {
  const deltaColor =
    delta?.tone === 'positive'
      ? 'text-[#15803d]'
      : delta?.tone === 'negative'
      ? 'text-[#dc2626]'
      : delta?.tone === 'accent'
      ? 'text-[#c73a0f]'
      : 'text-[#525252]';

  return (
    <div className="card-soft p-5 flex flex-col justify-between gap-3">
      <div className="text-[13px] font-medium text-[#737373]">
        {title}
      </div>

      <div
        className={`text-[28px] leading-none font-medium tabular-nums ${
          accent ? 'text-[#c73a0f]' : 'text-[#171717]'
        }`}
      >
        {value}
      </div>

      {(subtitle || delta) && (
        <div className="flex items-center gap-2 text-xs tabular-nums">
          {delta && (
            <span className={`font-medium font-mono ${deltaColor}`}>
              {delta.text}
            </span>
          )}
          {delta && subtitle && <span className="text-[#d4d4d8]">·</span>}
          {subtitle && (
            <span className="text-[#737373] truncate">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
