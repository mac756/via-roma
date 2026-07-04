import type { City, CityId } from '../types';

/**
 * Notable cities of the Roman world, with [longitude, latitude] in degrees.
 * `eras` controls visibility per era on the interactive map.
 * Flavor text is brief and atmospheric — for orientation, not exposition.
 */
export const CITIES: Record<CityId, City> = {
  rome: {
    id: 'rome',
    name: 'Roma',
    modern: 'Rome, Italy',
    coords: [12.502, 41.9028],
    eras: ['foundation', 'republic', 'pax', 'crisis', 'fall'],
    flavor:
      'The Eternal City. Seven hills, a million souls at her height, and the beating heart of an empire that will outlive its own end in legend.',
  },
  alba: {
    id: 'alba',
    name: 'Alba Longa',
    modern: 'near Castel Gandolfo, Italy',
    coords: [12.65, 41.74],
    eras: ['foundation'],
    flavor:
      'The mother-city of Latium, birthplace of Romulus and Remus. Its king will fall to Rome — and its people will seed a new people.',
  },
  carthage: {
    id: 'carthage',
    name: 'Carthago',
    modern: 'near Tunis, Tunisia',
    coords: [10.32, 36.85],
    eras: ['republic', 'pax', 'crisis', 'fall'],
    flavor:
      "Rome's great rival — a Phoenician merchant empire that ruled the western sea. Three wars will reduce it to salt and silence.",
  },
  cannae: {
    id: 'cannae',
    name: 'Cannae',
    modern: 'Apulia, Italy',
    coords: [15.16, 41.27],
    eras: ['republic'],
    flavor:
      'A village in Apulia. Here Hannibal encircled and destroyed the largest Roman army ever assembled — 50,000 dead in a single afternoon.',
  },
  capua: {
    id: 'capua',
    name: 'Capua',
    modern: 'near Caserta, Italy',
    coords: [14.25, 41.08],
    eras: ['republic', 'pax'],
    flavor:
      'A city of luxury and gladiator schools. Here Spartacus began the revolt that would terrify Rome for two years.',
  },
  rubicon: {
    id: 'rubicon',
    name: 'Rubicon',
    modern: 'Emilia-Romagna, Italy',
    coords: [12.42, 44.1],
    eras: ['republic'],
    flavor:
      'A modest river that marked the border of Italy proper. To cross it at the head of an army was treason. Caesar crossed it anyway.',
  },
  alexandria: {
    id: 'alexandria',
    name: 'Alexandria',
    modern: 'Alexandria, Egypt',
    coords: [29.92, 31.2],
    eras: ['republic', 'pax', 'crisis', 'fall'],
    flavor:
      'The greatest city of the Greek east — its Library and Lighthouse wonders of the world, its grain the lifeline of Rome.',
  },
  londinium: {
    id: 'londinium',
    name: 'Londinium',
    modern: 'London, England',
    coords: [-0.12, 51.51],
    eras: ['pax', 'crisis', 'fall'],
    flavor:
      'A foggy frontier outpost at the edge of the world, bridging the Thames. No one yet dreams it will outlast Rome herself.',
  },
  hadrianswall: {
    id: 'hadrianswall',
    name: 'Vallum Hadriani',
    modern: 'Northern England',
    coords: [-2.3, 55.0],
    eras: ['pax', 'crisis', 'fall'],
    flavor:
      "Hadrian's Wall — 73 miles of stone marking where Rome stopped and the untamed Picts began. An empire's hard edge.",
  },
  constantinople: {
    id: 'constantinople',
    name: 'Constantinopolis',
    modern: 'Istanbul, Türkiye',
    coords: [28.98, 41.01],
    eras: ['crisis', 'fall'],
    flavor:
      'New Rome. Built on the Bosphorus to guard the crossing between Europe and Asia, it will inherit the empire when the old city falls.',
  },
  ravena: {
    id: 'ravena',
    name: 'Ravenna',
    modern: 'Ravenna, Italy',
    coords: [12.2, 44.42],
    eras: ['fall'],
    flavor:
      'A marsh-bound refuge where the western court fled from danger. Its mosaics still glow; its emperors are all but forgotten.',
  },
  aquileia: {
    id: 'aquileia',
    name: 'Aquileia',
    modern: 'near Udine, Italy',
    coords: [13.37, 45.77],
    eras: ['republic', 'pax', 'crisis', 'fall'],
    flavor:
      'A great fortress-city guarding the Alpine approaches. It will be razed so thoroughly by Attila that its survivors flee to the lagoons of Venice.',
  },
};

export const CITY_LIST: City[] = Object.values(CITIES);
