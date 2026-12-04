import { REGISTRATION_URL } from './routes.js';

export const ROUTES_SECTION_CONTENT = Object.freeze({
  heading: 'Your Route to the Finish',
  description:
    "All four marathon routes begin and conclude at DY Patil College, making it the heart of the PCMC Grand Marathon. Whether you're taking on a shorter distance or pushing your limits over a longer run, each route offers a unique running experience. Explore the four routes, find the distance that matches your pace, and get ready to be part of a city-wide celebration of fitness, endurance and community.",
  ctaLabel: 'Register Now',
  registrationUrl: REGISTRATION_URL,
  cardActionLabel: 'View Route',
  routes: [
    {
      id: '42k',
      label: '42K Marathon Route',
      imageFile: 'PCMC Marathon Mascots_ 5K to 42K 1.png',
      variantClass: 'routes__mascot--42k',
      href: '#route-42k',
    },
    {
      id: '21k',
      label: '21K Half Marathon Route',
      imageFile: 'PCMC Marathon Mascots_ 5K to 42K 6.png',
      variantClass: 'routes__mascot--21k',
      href: '#route-21k',
    },
    {
      id: '10k',
      label: '10K Run Route',
      imageFile: '10k.png',
      variantClass: 'routes__mascot--10k',
      href: '#route-10k',
    },
    {
      id: '5k',
      label: '5K Fun Run Route',
      imageFile: '5k.png',
      variantClass: 'routes__mascot--5k',
      href: '#route-5k',
    },
  ],
});
