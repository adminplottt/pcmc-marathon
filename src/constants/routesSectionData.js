import { REGISTRATION_URL } from './routes.js';

export const ROUTES_SECTION_CONTENT = Object.freeze({
  heading: 'Your Route to the Finish',
  description:
    "All four marathon routes begin and conclude at DY Patil College, making it the heart of the PCMC Grand Marathon. Whether you're taking on a shorter distance or pushing your limits over a longer run, each route offers a unique running experience. Explore the four routes, find the distance that matches your pace, and get ready to be part of a city-wide celebration of fitness, endurance and community.",
  ctaLabel: 'Register Now',
  registrationUrl: REGISTRATION_URL,
  cardActionLabel: 'View Route',
  modalLocationLabel: 'Start And Finish',
  modalLocationValue: 'DY Patil College',
  routes: [
    {
      id: '42k',
      label: '42K Marathon Route',
      routeTitle: 'Route 1',
      distanceLabel: '42 Km',
      imageFile: 'PCMC Marathon Mascots_ 5K to 42K 1.png',
      mapImageFile: '42km.png',
      variantClass: 'routes__mascot--42k',
    },
    {
      id: '21k',
      label: '21K Half Marathon Route',
      routeTitle: 'Route 2',
      distanceLabel: '21 Km',
      imageFile: 'PCMC Marathon Mascots_ 5K to 42K 6.png',
      mapImageFile: '21km.png',
      variantClass: 'routes__mascot--21k',
    },
    {
      id: '10k',
      label: '10K Run Route',
      routeTitle: 'Route 3',
      distanceLabel: '10 Km',
      imageFile: '10k.png',
      mapImageFile: '10km.png',
      variantClass: 'routes__mascot--10k',
    },
    {
      id: '5k',
      label: '5K Fun Run Route',
      routeTitle: 'Route 4',
      distanceLabel: '5 Km',
      imageFile: '5k.png',
      mapImageFile: '5km.png',
      variantClass: 'routes__mascot--5k',
    },
  ],
});
