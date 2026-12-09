# Learning Hub architecture

The public entry point is `/learning-hub`. Its six sections lead to filtered resource collections or interview preparation. Eleven technology guides organise concepts, practice exercises, official references and relevant project catalogue links.

React Router and the existing Vite prerender pipeline use the same routes from `frontend/src/features/learning-hub/registry.js`. Lab controls load as a separate chunk on a lab page. The lab objectives, model explanations, applications and related links are available in prerendered HTML. The hub uses the site's existing navigation, section reveals, focus styles and reduced-motion preference. The header and footer use a smaller WebP copy of the same logo. The hub hero uses responsive WebP sources with fixed dimensions.

## Content and publishing

The versioned registry combines:
 
- `catalog.js` for external courses, lab descriptions and reviewed official destinations.
- `sheets.js` for cheat sheets, original examples and exercises.
- `paths.js` for technology guides and roadmaps.
- `registry.js` for validated links, routes and resource search.

Changes to these resources ship through the normal application build. In the existing admin resource manager, an editor can also create a supplemental Developer Resources entry by selecting a reviewed reference destination, setting its technology and choosing Draft or Published. Published entries use the record's title and description and the destination's configured URL. Existing records without a reviewed destination stay in the admin catalogue. The public endpoint returns a bounded projection of explicitly published references and the frontend resolves keys against its allowlist. The built-in library works when the supplemental API is unavailable. Set `VITE_API_URL` to the existing backend origin to load supplemental references.

## Local progress

Bookmarks, recent resource IDs, lab position and inputs, completion and roadmap topics use `shiksha.learning-hub.v1` in local storage. Changes propagate to open same-origin tabs. Browser data can be cleared with the browser's site data controls. The hub uses anonymous browser state for both signed-in and signed-out students. A lab text field is local to the browser, including after refresh. The hub sends no learning progress or lab inputs to the API.

## Existing site

The homepage adds a four-card learning section. The navigation adds desktop and mobile links while retaining the existing sections. The original `/cheatsheet` page remains available from both Resources and the new cheat sheet library. Project routes and the existing authentication and role checks continue to serve their original entry points.
