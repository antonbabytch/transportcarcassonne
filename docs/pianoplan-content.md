# Pianoplan content and image provenance

Updated 2026-12-22. Owner confirmed the purchased machine is on site and ready for work.

- Exact purchase: HNVI lot 198054, Pianoplan 600J Speedy Vertical, year 2011, rated load 600 kg.
- User-supplied source: https://www.hnvi.nl/gesloten/rupstraploper-pianoplan-type-600j-speedy-verticale-bouwjaar-2011-max-draaglast-600-kg/198054
- Technical source: https://www.ctelift.com/wp-content/uploads/2015/11/PIANOPLAN_2018-07_EN.pdf
- The auction photos are no longer used on the pages. The four replacement images supplied by the owner illustrate handling a safe and pianos; they do not document a specific job, location or the exact unit purchased. Do not present them as customer references.
- To rebuild from the four original PNGs, run `node scripts/prepare-pianoplan-images.mjs <source-directory>`. The site uses two WebP sizes per frame, resized proportionally without cropping or enlargement, with metadata stripped. Keep source files outside the public directory.
- Do not extrapolate dimensions or operating limits from later models to the 2011 machine. The machine's nameplate and operating manual govern operation.
- Do not promise passage on every staircase, full insurance coverage, guaranteed SEO ranking or autonomous operation.

## Blog workflow

Add future articles under `src/content/blog/` with title, description, publication date, optional image/imageAlt and tags. Images should be optimised and any plates/client identifiers hidden before publication. Mark unfinished articles `draft: true`.

Suggested tags: Conseils, Équipement, Actualités, Réalisations. Include only real, verified job facts and approved photographs. A job article should explain the request, access constraints, preparation and actual work, then link to the appropriate service and quote page. Do not invent cities, customer testimonials, weights or dates. No unattended publication or new data forwarding is configured.
