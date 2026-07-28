## Adding your own pictures

- **Profile photo:** replace `profile.jpg` in this folder with your real photo
  (keep the filename, or update the import in `src/pages/Home.jsx`). A square
  image around 500×500px works best.
- **Project screenshots:** if you want images on the Projects page, add them
  here (e.g. `project-1.png`) and import them into `src/pages/Projects.jsx`,
  or upload them through the Django admin and serve them from the API's
  `/api/projects/` endpoint instead.

The current `profile.jpg` is a generated placeholder so the site builds and
looks intentional out of the box — swap it out before you launch.
