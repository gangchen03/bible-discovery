import React, { useState, useEffect } from 'react';
import BibleMap from './components/Map/BibleMap';
import Timeline from './components/Timeline/Timeline';
import EventCard from './components/EventDetail/EventCard';
import PersonPanel from './components/PersonDetail/PersonPanel';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { eventsEn, eventsZh } from './data/events_i18n';
import { peopleEn, peopleZh } from './data/people_i18n';
import { BibleEvent } from './data/types';
import { Person } from './data/types';

function AppContent() {
  const { language, setLanguage, t } = useLanguage();

  const events = language === 'zh' ? eventsZh : eventsEn;
  const people = language === 'zh' ? peopleZh : peopleEn;

  const [selectedEvent, setSelectedEvent] = useState<BibleEvent | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  // Initialize selected event when data changes
  useEffect(() => {
    if (!selectedEvent) {
      setSelectedEvent(events[0]);
    } else {
      // Try to find the same event in the new language
      const currentId = selectedEvent.id;
      const newEvent = events.find(e => e.id === currentId) || events[0];
      setSelectedEvent(newEvent);
    }
  }, [language, events, selectedEvent]); // Added selectedEvent to dependency array to avoid stale closure issues if selectedEvent changes internally

  const handlePersonSelect = (personName: string) => {
    // We need to map names if they differ, but for now keys are English names in both
    const person = people[personName];
    if (person) {
      setSelectedPerson(person);
    } else {
      console.warn(`Person data not found for: ${personName}`);
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col relative overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full z-20 p-4 pointer-events-none flex justify-between items-start">
        <div className="glass-panel inline-block px-6 py-3 rounded-full pointer-events-auto">
          <h1 className="text-2xl font-bold text-[var(--color-blue-deep)] m-0">
            {t('app.title')}
          </h1>
        </div>

        {/* Language Switcher */}
        <div className="glass-panel inline-flex rounded-full pointer-events-auto overflow-hidden">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 font-bold transition-colors ${language === 'en' ? 'bg-[var(--color-blue-deep)] text-white' : 'text-[var(--color-blue-deep)] hover:bg-white/50'}`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('zh')}
            className={`px-4 py-2 font-bold transition-colors ${language === 'zh' ? 'bg-[var(--color-blue-deep)] text-white' : 'text-[var(--color-blue-deep)] hover:bg-white/50'}`}
          >
            中文
          </button>
        </div>
      </header>

      {/* Main Content Area (Map) */}
      <main className="flex-1 relative">
        <BibleMap
          events={events}
          selectedEvent={selectedEvent}
          onEventSelect={setSelectedEvent}
          language={language}
        />

        {/* Floating Event Card */}
        {selectedEvent && (
          <div className="absolute top-24 left-8 z-10 max-w-md w-full pointer-events-none">
            <div className="pointer-events-auto">
              <EventCard
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
                onPersonSelect={handlePersonSelect}
                t={t}
              />
            </div>
          </div>
        )}

        {/* Person Detail Panel (Slide-over) */}
        {selectedPerson && (
          <PersonPanel
            person={selectedPerson}
            onClose={() => setSelectedPerson(null)}
            t={t}
          />
        )}
      </main>

      {/* Timeline Footer */}
      <footer className="h-48 z-20 relative shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
        <Timeline
          events={events}
          selectedEvent={selectedEvent}
          onEventSelect={setSelectedEvent}
          t={t}
        />
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
