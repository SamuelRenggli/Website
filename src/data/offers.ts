import type { L10n } from '../i18n';

export interface Offer {
  title: L10n;
  photo: string;
  alt: L10n;
}

export const winter: Offer[] = [
  {
    title: { de: 'Skitouren', en: 'Ski touring' },
    photo: 'skitour-gruppe',
    alt: {
      de: 'Eine Gruppe steigt mit Ski und Fellen im Nebel einen Hang hinauf',
      en: 'A group skinning up a slope in the fog',
    },
  },
  {
    title: { de: 'Freeride', en: 'Freeride' },
    photo: 'freeride-bellwald',
    alt: { de: 'Skifahrer in orangem Anzug fährt durch tiefen Pulverschnee', en: 'Skier in orange riding deep powder' },
  },
  {
    title: { de: 'Skihochtouren', en: 'Ski mountaineering' },
    photo: 'skihochtour-seil',
    alt: {
      de: 'Seilschaft mit Ski steigt einen steilen Firnhang unter blauem Himmel hinauf',
      en: 'Roped team on skis climbing a steep snow slope under a blue sky',
    },
  },
  {
    title: { de: 'Ausbildungskurse', en: 'Training courses' },
    photo: 'skitour-sonne',
    alt: { de: 'Aufstiegsspur im Gegenlicht der Sonne', en: 'Skin track against the sun' },
  },
];

export const summer: Offer[] = [
  {
    title: { de: 'Hochtouren', en: 'Mountaineering' },
    photo: 'hochtour-gletscher',
    alt: { de: 'Seilschaft quert einen zerklüfteten Gletscher', en: 'Roped team crossing a crevassed glacier' },
  },
  {
    title: { de: 'Gratklettern', en: 'Ridge climbing' },
    photo: 'gratklettern',
    alt: {
      de: 'Seilschaft klettert über einen Granitgrat vor tiefblauem Himmel',
      en: 'Roped climber on a granite ridge against a deep blue sky',
    },
  },
  {
    title: { de: 'Mehrseillängenklettern', en: 'Multi-pitch climbing' },
    photo: 'mehrseillaengen',
    alt: {
      de: 'Kletterer mit Rucksack an einer steilen Felsplatte hoch über einem Gletscher',
      en: 'Climber with a backpack on a steep rock slab high above a glacier',
    },
  },
  {
    title: { de: 'Sportklettern', en: 'Sport climbing' },
    photo: 'sportklettern',
    alt: {
      de: 'Person mit rotem Helm klettert an einer senkrechten Felswand vor blauem Himmel',
      en: 'Climber in a red helmet on a vertical rock face against a blue sky',
    },
  },
  {
    title: { de: 'Climb & Fly', en: 'Climb & Fly' },
    photo: 'climb-and-fly',
    alt: {
      de: 'Blick vom Gleitschirm auf einen vergletscherten Gipfel',
      en: 'View from a paraglider onto a glaciated summit',
    },
  },
  {
    title: { de: 'Ausbildungskurse', en: 'Training courses' },
    photo: 'kurs-felsstufe',
    alt: {
      de: 'Zwei Bergsteiger mit Helm steigen über eine Felsstufe',
      en: 'Two climbers in helmets coming up a rock step',
    },
  },
];
