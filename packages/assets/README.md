# Shared assets

Keep shared images in `src/images` and shared SVG/icon components in `src/icons`.
Export actual files by name from their index modules as they are introduced.
Use `@vaad/assets/images` / `@vaad/assets/icons`, or explicit subpaths for static
images. No placeholder logos or generated assets are included. Raw SVG imports
need an asset loader; export SVG React components for a loader-free icon API.
This package is not a public web server. Auth-only artwork belongs in auth.
