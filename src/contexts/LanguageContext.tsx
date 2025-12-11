import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "app.title": "Bible History & Geography",
    "map.loading": "Loading Map...",
    "timeline.title": "Timeline",
    "event.significance": "Significance",
    "event.people": "Key People",
    "person.lineage": "Lineage & Heritage",
    "person.events": "Key Life Events",
    "person.faith": "Faith",
    "person.acts": "Inspiring Acts",
    "person.description": "Description"
  },
  zh: {
    "app.title": "圣经历史与地理",
    "map.loading": "地图加载中...",
    "timeline.title": "时间轴",
    "event.significance": "重要意义",
    "event.people": "关键人物",
    "person.lineage": "家谱与传承",
    "person.events": "生平大事",
    "person.faith": "信仰见证",
    "person.acts": "感人事迹",
    "person.description": "人物简介"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
