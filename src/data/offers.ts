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
    title: { de: 'Hochtouren', en: 'Alpine tours' },
    photo: 'hochtour-gletscher',
    alt: { de: 'Seilschaft quert einen zerklüfteten Gletscher', en: 'Roped team crossing a crevassed glacier' },
  },
  {
    title: { de: 'Klettern', en: 'Climbing' },
    photo: 'gratkletterei',
    alt: { de: 'Bergsteiger klettern über einen Felsgrat', en: 'Climbers on a rocky ridge' },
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
