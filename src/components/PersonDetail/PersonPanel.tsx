import React from 'react';
import { Person } from '../../data/people';

interface PersonPanelProps {
  person: Person;
  onClose: () => void;
  t: (key: string) => string;
}

const PersonPanel: React.FC<PersonPanelProps> = ({ person, onClose, t }) => {
  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-[var(--color-parchment)] shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300 ease-in-out border-l border-[var(--color-gold)]">
      <div className="p-8 relative min-h-full">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-[var(--color-blue-deep)] transition-colors p-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-8 text-center border-b border-[var(--color-gold)] pb-6">
          <div className="w-24 h-24 mx-auto bg-[var(--color-blue-dark)] rounded-full flex items-center justify-center mb-4 shadow-lg border-2 border-[var(--color-gold)]">
            <span className="text-4xl text-[var(--color-gold)] font-heading">
              {person.name.charAt(0)}
            </span>
          </div>
          <h2 className="text-4xl font-bold text-[var(--color-blue-deep)] mb-2">{person.name}</h2>
          <p className="text-[var(--color-gold)] font-bold uppercase tracking-widest text-sm">{person.title}</p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <section>
            <h3 className="flex items-center text-[var(--color-blue-deep)] font-bold text-lg mb-3">
              <span className="mr-2">📜</span> {t('person.description')}
            </h3>
            <p className="text-gray-700 leading-relaxed italic">
              "{person.description}"
            </p>
          </section>

          <section className="bg-white/50 p-4 rounded-lg border border-[var(--color-gold-light)]">
            <h3 className="flex items-center text-[var(--color-blue-deep)] font-bold text-lg mb-3">
              <span className="mr-2">🌳</span> {t('person.lineage')}
            </h3>
            <p className="text-gray-700">
              {person.lineage}
            </p>
          </section>

          <section>
            <h3 className="flex items-center text-[var(--color-blue-deep)] font-bold text-lg mb-3">
              <span className="mr-2">⭐</span> {t('person.events')}
            </h3>
            <ul className="space-y-2">
              {person.lifeEvents.map((event, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[var(--color-gold)] mr-2 mt-1">●</span>
                  <span className="text-gray-700">{event}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="flex items-center text-[var(--color-blue-deep)] font-bold text-lg mb-3">
              <span className="mr-2">🙏</span> {t('person.faith')}
            </h3>
            <div className="bg-[var(--color-blue-dark)] text-[var(--color-parchment)] p-5 rounded-lg shadow-inner">
              <p className="italic">
                {person.faith}
              </p>
            </div>
          </section>

          <section>
            <h3 className="flex items-center text-[var(--color-blue-deep)] font-bold text-lg mb-3">
              <span className="mr-2">✨</span> {t('person.acts')}
            </h3>
            <p className="text-gray-700 border-l-4 border-[var(--color-gold)] pl-4">
              {person.inspiringActs}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PersonPanel;
