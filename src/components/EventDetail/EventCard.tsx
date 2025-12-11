import React from 'react';
import { BibleEvent } from '../../data/events';

interface EventCardProps {
  event: BibleEvent;
  onClose: () => void;
  onPersonSelect: (personName: string) => void;
  t: (key: string) => string;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClose, onPersonSelect, t }) => {
  return (
    <div className="glass-panel p-6 rounded-xl max-w-md w-full animate-fade-in relative text-[var(--color-text-main)]">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-[var(--color-blue-deep)] transition-colors"
      >
        ✕
      </button>

      <div className="mb-4">
        <span className="inline-block px-2 py-1 text-xs font-bold tracking-wider uppercase bg-[var(--color-blue-deep)] text-white rounded mb-2">
          {event.type}
        </span>
        <h2 className="text-3xl font-bold text-[var(--color-blue-deep)] mb-1">{event.title}</h2>
        <div className="flex items-center text-[var(--color-gold)] font-bold text-sm">
          <span className="mr-4">📅 {event.date}</span>
          <span>📍 {event.location.name}</span>
        </div>
      </div>

      <div className="prose prose-sm max-w-none">
        <p className="text-lg leading-relaxed mb-4">
          {event.description}
        </p>

        <div className="bg-[var(--color-parchment-dark)] p-4 rounded-lg border-l-4 border-[var(--color-gold)] mb-4">
          <h4 className="text-sm font-bold uppercase text-[var(--color-blue-deep)] mb-2">{t('event.significance')}</h4>
          <p className="italic text-sm">
            {event.significance}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">{t('event.people')}</h4>
          <div className="flex flex-wrap gap-2">
            {event.people.map(person => (
              <button
                key={person}
                onClick={() => onPersonSelect(person)}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-[var(--color-blue-deep)] hover:bg-[var(--color-blue-deep)] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                {person}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
