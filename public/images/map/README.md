# Leaflet Marker Icons (Self-Hosted)

Copy these files from the installed leaflet package:

```bash
cp node_modules/leaflet/dist/images/marker-icon.png public/images/map/
cp node_modules/leaflet/dist/images/marker-icon-2x.png public/images/map/
cp node_modules/leaflet/dist/images/marker-shadow.png public/images/map/
```

Then create an active marker with a tinted version:
- marker-icon-active.png  → tinted green (#3faf95) version of marker-icon.png
  Use: `convert marker-icon.png -colorize 0,50,40 marker-icon-active.png` (ImageMagick)
  Or simply use the same icon and rely on CSS/popup open for hover feedback.
