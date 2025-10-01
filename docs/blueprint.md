# **App Name**: Video Dashboard

## Core Features:

- Tab Navigation: A top navigation bar or side menu with 10 tabs (Order 1 through Order 10). Clicking a tab shows its own grid of 100 video cards.
- Video Card Grid: Each tab displays a 10x10 grid of cards (100 cards total). Each card contains a YouTube embed (iframe). Cards auto-update when a new video link is pasted into the input box.
- Input Box: A text box where the user pastes a YouTube link. A “Set Video” button fills all 100 cards in that tab with the pasted video.
- Play All Button: When clicked, all 100 embedded iframes in that tab begin playback at once. Uses YouTube IFrame Player API to control autoplay on multiple embeds.
- Proxy / VPN Option: Each tab has an option (dropdown or input) to set a proxy server address. All video requests in that tab route through that proxy. Requires a backend layer that fetches YouTube embeds using the chosen proxy, then serves them to the frontend. Example: /proxy/order1, /proxy/order2 endpoints, each bound to a different IP/proxy. This feature utilizes backend proxy support.
- Firebase Integration: Firebase Hosting hosts the site. Firebase Firestore DB saves per-tab video link, so the grid stays populated even on refresh. Firebase Functions handle backend proxy routing logic (optional). Firebase Auth (optional) restricts access to admin/user roles.

## Style Guidelines:

- Tabbed Layout