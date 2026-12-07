# PixelArcade

Dedicated deployment of the existing Pixel arcade and PixelAI. The workflow builds the pinned verified Pixel Portal source and the preserved PixelAI source, then rebases frontend paths to `/pixel-arcade/`.

https://hellven73.github.io/pixel-arcade/

Accounts continue to use the existing https://pixelarcade.com.au/github-api backend. No database or account migrations are performed. Browser settings/favourites remain on the same GitHub origin. The custom domain and its production backend stay intact; do not change DNS to Pages because that would break server routes.

Legacy source is preserved on `backup/pre-ecosystem-2026-12-07`. Updating the pinned source in the workflow publishes a new arcade release. No new paid hosting is enabled.
