export interface BibleEvent {
  id: string;
  title: string;
  date: string;
  year: number;
  location: { lat: number; lng: number; name: string };
  description: string;
  significance: string;
  people: string[];
  type: 'Old Testament' | 'New Testament';
  book: string;
}

export interface Person {
  id: string;
  name: string;
  title: string;
  lineage: string;
  lifeEvents: string[];
  faith: string;
  inspiringActs: string;
  description: string;
}
