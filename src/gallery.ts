import './styles/base.css';
import './styles/site.css';
import './styles/gallery.css';

import { header, footer } from './ui/chrome';
import { gallery } from './ui/gallery-page';
import { mount, boot } from './ui/behaviour';

/**
 * The gallery entry point. It shares the shell and every behaviour with the
 * home page and adds only its own stylesheet — the specimen CSS, which is the
 * heaviest file on the site, is never loaded here because nothing on this page
 * renders a specimen.
 */

mount([
  header('gallery'),
  `<main id="main" tabindex="-1">`,
  gallery(),
  `</main>`,
  footer('gallery'),
]);

boot();
