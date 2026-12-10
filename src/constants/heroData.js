import { REGISTRATION_URL } from './routes.js';

export const HERO_CONTENT = Object.freeze({
  brandLogoFile: 'PCMC_Marathon_Logo_white(1) 1.png',
  brandLogoAlt: 'PCMC Grand Marathon',
  heroTitleImageFile: 'PCMC_Marathon_Logo_white(1) 1.png',
  hashtagImageFile: 'Group 2@3x@2x 2.png',
  backgroundImageFile: 'Bg.png',
  mascotImageFile: 'VEERRUNNINGG 1.png',
  wavesImageFile: 'DYNAMICWAVES 1.png',
  eventDateImageFile: '10JAN2026 1.png',
  qrCodeImageFile: 'QRCODEILY 1.png',
  titleLine1: 'PCMC GRAND',
  titleLine2: 'MARATHON',
  hashtag: '#RUN FOR PCMC',
  eventDate: {
    day: '10',
    ordinal: 'th',
    month: 'JANUARY',
    year: '2027',
  },
  qrCaption: 'SCAN TO REGISTER',
  ctaLabel: 'Register Now',
  registrationUrl: REGISTRATION_URL,
  crests: [
    {
      id: 'pcmc',
      label: 'Pimpri Chinchwad Municipal Corporation',
      imageFile: 'Maharashtra Sports and Youth Services Emblem 2.png',
      variantClass: 'hero__crest-img--pcmc',
    },
    {
      id: 'maharashtra-sports',
      label: 'Maharashtra Sports and Youth Services',
      imageFile: 'Maharashtra Sports and Youth Services Emblem 1.png',
      variantClass: 'hero__crest-img--sports',
    },
  ],
  poweredBy: {
    label: 'POWERED BY',
    name: 'Kohinoor Group',
    imageFile: 'Maharashtra Sports and Youth Services Emblem 3.png',
  },
  certifiedBy: {
    label: 'CERTIFIED BY',
    name: 'World Athletics Certified Measured Course',
    imageFile: '4th logo.png',
  },
  partnerGroups: [
    {
      id: 'registration',
      heading: 'REGISTRATION PARTNERS',
      partners: [
        {
          id: 'india-running',
          name: 'INDIA RUNNING',
          subtitle: '',
          imageFile: 'indiarunning.png',
        },
      ],
    },
    {
      id: 'volunteer',
      heading: 'VOLUNTEER PARTNERS',
      partners: [
        {
          id: 'symbiosis',
          name: 'Symbiosis School of Sports Sciences',
          subtitle: '',
          imageFile: 'symboisis.png',
        },
      ],
    },
    {
      id: 'hydration',
      heading: 'HYDRATION PARTNERS',
      partners: [
        {
          id: 'bisleri',
          name: 'Bisleri',
          subtitle: '',
          imageFile: 'Bisleri.png',
        },
      ],
    },
    {
      id: 'associate',
      heading: 'ASSOCIATE SPONSORS',
      partners: [
        {
          id: 'dolphin-group',
          name: 'dolphin',
          subtitle: 'GROUP',
          imageFile: 'Dolphin Group Logo PNG(2) 1.png',
        },
        {
          id: 'tata-motors',
          name: 'TATA MOTORS',
          subtitle: 'COMMERCIAL VEHICLES | Better Always',
          imageFile: 'TMCV Better Always LOGO Tata Blue color 1.png',
        },
        {
          id: 'tata-cars',
          name: 'TATA.CARS',
          subtitle: "NOTHING'S TOO FAR",
          imageFile: 'tatacars.png',
        },
      ],
    },
    {
      id: 'energy',
      heading: 'ENERGY PARTNERS',
      partners: [
        {
          id: 'fast',
          name: 'Fast&Up',
          subtitle: '',
          imageFile: 'fast.png',
        },
      ],
    },
    {
      id: 'recovery',
      heading: 'RECOVERY PARTNERS',
      partners: [
        {
          id: 'bse-aarc',
          name: 'BSE AARC',
          subtitle: 'SPORTS MEDICINE',
          imageFile: '1stbrandicon.png',
        },
      ],
    },
    {
      id: 'end-badges',
      heading: '',
      partners: [
        {
          id: 'hero-badge-1',
          name: 'PCMC Partner Crest',
          subtitle: '',
          imageFile: '1hero.png',
        },
        {
          id: 'hero-badge-2',
          name: 'PCMC Police Crest',
          subtitle: '',
          imageFile: 'lasthero.png',
        },
      ],
    },
  ],
});
