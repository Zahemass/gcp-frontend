import React, { useEffect, useState } from 'react';
import Card from '../shared/Card';
import TimelineEvent from './TimelineEvent';
import TimelineChart from './TimelineChart';
import { getTimeline } from '../../services/timeline.service';
import { TimelineEvent as TimelineItem } from '../../types/timeline.types';

const TimelineView: React.FC<{ caseId?: string }> = ({ caseId = '1' }) => {
  const [events, setEvents] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTimeline(caseId).then((data) => {
      setEvents(data);
      setLoading(false);
    });
  }, [caseId]);

  const chartItems = events.map((e) => ({
    label: e.title,
    start: new Date(e.date),
    end: new Date(e.date),
  }));

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-6">
        <Card title="Chronology">
          {loading ? (
            <div className="text-muted">Loading timeline…</div>
          ) : (
            <div className="d-flex flex-column">
              {events.map((e) => (
                <TimelineEvent
                  key={e.id}
                  title={e.title}
                  when={e.date}
                  meta={e.description}
                  type={e.type}
                />
              ))}
              {events.length === 0 && <div className="text-muted">No events yet.</div>}
            </div>
          )}
        </Card>
      </div>

      <div className="col-12 col-lg-6">
        <Card title="Timeline Chart">
          <TimelineChart items={chartItems} />
        </Card>
      </div>
    </div>
  );
};

export default TimelineView;
