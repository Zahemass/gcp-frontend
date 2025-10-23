import React from 'react';

/**
 * Minimal placeholder without external chart libs.
 * Renders a simple horizontal bar timeline using Bootstrap progress.
 */
type Item = { label: string; start: Date; end: Date };
const daysBetween = (a: Date, b: Date) => Math.max(1, Math.round((b.getTime() - a.getTime()) / 86400000));

const TimelineChart: React.FC<{ items: Item[] }> = ({ items }) => {
  if (items.length === 0) return <div className="text-muted">No events to chart.</div>;
  const min = new Date(Math.min(...items.map(i => i.start.getTime())));
  const max = new Date(Math.max(...items.map(i => i.end.getTime())));
  const total = daysBetween(min, max);

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((i, idx) => {
        const left = (daysBetween(min, i.start) / total) * 100;
        const width = (daysBetween(i.start, i.end) / total) * 100;
        return (
          <div key={idx}>
            <div className="small">{i.label}</div>
            <div className="progress" style={{ height: 10 }}>
              <div className="progress-bar" role="progressbar" style={{ width: `${width}%`, marginLeft: `${left}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TimelineChart;
