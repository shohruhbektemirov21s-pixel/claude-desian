import './styles/base.css';
import './styles/site.css';
import './styles/specimen.css';

import { header, footer } from './ui/chrome';
import { hero, catalogue, skills, guide, resources } from './ui/sections';
import { mount, boot } from './ui/behaviour';

/**
 * Home page entry point.
 *
 * The document is built once as a string and parsed in a single assignment;
 * everything that happens afterwards lives in ui/behaviour.ts and is shared
 * with the gallery page.
 */

mount([
  header('home'),
  `<main id="main" tabindex="-1">`,
  hero(),
  catalogue(),
  skills(),
  guide(),
  resources(),
  `</main>`,
  footer('home'),
]);

boot();
