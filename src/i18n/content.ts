// Paraglide messages are flat string leaves (no array message type, by
// design — each message compiles to its own tree-shakeable function), so
// list content still has to be rebuilt in code. This module is that single
// place: structural shape (order, urls, which image goes where) lives here
// in code, text comes from `m.*()`, and the views just map over the result.
import { m } from '../paraglide/messages.js';
import { getLocale } from '../paraglide/runtime.js';
import esHome from '../assets/moone/es-inicio.jpg';
import esPace from '../assets/moone/es-dia.jpg';
import esDetected from '../assets/moone/es-avisos.jpg';
import esSplit from '../assets/moone/es-reparto.jpg';
import enHome from '../assets/moone/en-inicio.jpg';
import enPace from '../assets/moone/en-dia.jpg';
import enDetected from '../assets/moone/en-avisos.jpg';
import enSplit from '../assets/moone/en-reparto.jpg';

const mooneScreens = {
  es: [esHome, esPace, esDetected, esSplit],
  en: [enHome, enPace, enDetected, enSplit],
};

export type HomeProject = {
  nombre: string;
  desc: string;
  tags: string[];
  url?: string;
  source?: string;
  closed?: boolean;
};

/**
 * "What I build" cards on the home page. Structural fields (url, source,
 * closed) are identical regardless of locale; text comes from messages
 * home_project_{i}_nombre / _desc / _tag_{j}.
 */
export function getHomeProjects(): HomeProject[] {
  return [
    {
      nombre: m.home_project_1_nombre(),
      desc: m.home_project_1_desc(),
      tags: [m.home_project_1_tag_0(), m.home_project_1_tag_1(), m.home_project_1_tag_2()],
      closed: true,
    },
    {
      nombre: m.home_project_2_nombre(),
      desc: m.home_project_2_desc(),
      tags: [m.home_project_2_tag_0(), m.home_project_2_tag_1(), m.home_project_2_tag_2()],
      url: '/moone',
      closed: true,
    },
    {
      nombre: m.home_project_3_nombre(),
      desc: m.home_project_3_desc(),
      tags: [m.home_project_3_tag_0(), m.home_project_3_tag_1()],
      url: 'https://vontus.github.io/pinatarius-2026-galeria/',
      source: 'https://github.com/vontus/pinatarius-2026-galeria',
    },
    {
      nombre: m.home_project_4_nombre(),
      desc: m.home_project_4_desc(),
      tags: [m.home_project_4_tag_0(), m.home_project_4_tag_1()],
      url: 'https://t.me/urbandictionarybot',
      source: 'https://github.com/vontus/UrbanDictionaryBot',
    },
  ];
}

/**
 * Moone screenshot gallery: same slots in both locales, each with its own
 * screenshots; alt/caption come from messages moone_screen_{i}_alt / _caption.
 */
export function getMooneScreens() {
  const [home, pace, detected, split] = mooneScreens[getLocale()];
  return [
    { src: home, alt: m.moone_screen_0_alt(), caption: m.moone_screen_0_caption() },
    { src: pace, alt: m.moone_screen_1_alt(), caption: m.moone_screen_1_caption() },
    { src: detected, alt: m.moone_screen_2_alt(), caption: m.moone_screen_2_caption() },
    { src: split, alt: m.moone_screen_3_alt(), caption: m.moone_screen_3_caption() },
  ];
}

export function getMooneFeatures() {
  return [m.moone_feature_0(), m.moone_feature_1(), m.moone_feature_2(), m.moone_feature_3()];
}
