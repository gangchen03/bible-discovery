import React from 'react';
import { BibleEvent } from '../../data/events';

interface TimelineProps {
  events: BibleEvent[];
  selectedEvent: BibleEvent | null;
  onEventSelect: (event: BibleEvent) => void;
  t: (key: string) => string;
}

const Timeline: React.FC<TimelineProps> = ({ events, selectedEvent, onEventSelect, t }) => {
  // Sort events by year
  const sortedEvents = [...events].sort((a, b) => a.year - b.year);

  return (
    <div className="w-full h-full overflow-x-auto glass-panel-dark flex items-center p-4 gap-8 relative">
      {/* Connecting Line */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-white/20 -translate-y-1/2 z-0" />

      {sortedEvents.map((event) => {
        const isSelected = selectedEvent?.id === event.id;
        return (
          <div
            key={event.id}
            className={`relative z-10 flex-shrink-0 flex flex-col items-center cursor-pointer transition-all duration-300 group ${isSelected ? 'scale-110' : 'hover:scale-105'}`}
            onClick={() => onEventSelect(event)}
          >
            {/* Date Bubble */}
            <div className={`
              mb-3 px-3 py-1 rounded-full text-xs font-bold border transition-colors duration-300
              ${isSelected
                ? 'bg-[var(--color-gold)] text-[var(--color-blue-dark)] border-[var(--color-gold)]'
                : 'bg-transparent text-gray-400 border-gray-600 group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-gold)]'}
            `}>
              {event.date}
            </div>

            {/* Node */}
            <div className={`
              w-4 h-4 rounded-full border-2 transition-colors duration-300
              ${isSelected
                ? 'bg-[var(--color-gold)] border-[var(--color-gold)] shadow-[0_0_15px_var(--color-gold)]'
                : 'bg-[var(--color-blue-dark)] border-gray-500 group-hover:border-[var(--color-gold)]'}
            `} />

            {/* Title */}
            <div className={`
              mt-3 text-sm font-heading text-center w-32 transition-colors duration-300
              ${isSelected ? 'text-[var(--color-gold)]' : 'text-gray-400 group-hover:text-gray-200'}
            `}>
              {event.title}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
