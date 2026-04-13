# Card Blaster for Webex frontend

Single-page React app for the Card Blaster project. This frontend talks to the Card Blaster backend and lets a user send Webex Adaptive Cards on their own behalf through a Webex integration.

The backend handles the Webex integration login flow, session state, and server-side calls to the Webex APIs. This frontend is the browser UI for that workflow.

Backend repository: [card-blaster-backend](https://github.com/dchosnek/card-blaster-backend)

## What this app does

After a user signs in with the Webex integration, the app can:

- load the user profile and current authentication state
- fetch the rooms and direct-message spaces the user can send to
- validate Adaptive Card JSON in the browser before submission
- send a card payload to one or more Webex destinations
- show recent card activity and allow deletion of sent cards
- upload images and provide public URLs that can be used inside Adaptive Cards
- switch from human mode into bot mode by supplying a bot token

In normal usage, a person designs a card in the Webex Adaptive Card Designer, pastes the JSON into this app, chooses one or more rooms, and submits it. The backend then sends the card through Webex using the authenticated session.

## Authentication model

This project is built around a Webex integration, not a standalone bot-only workflow.

- The user starts by logging in through the backend's `/auth/login` route.
- The backend completes the integration auth flow and stores the user session.
- The frontend uses that session to fetch user details, room lists, images, and card history.
- When bot mode is enabled, the backend temporarily sends cards using the supplied bot token instead of the logged-in human user.

Because of that split, the frontend expects the backend to be present and handling both `/auth` and `/api` routes.

## Main screens and behaviors

- Landing page: explains the two-step flow of designing a Webex Adaptive Card and then logging in to send it.
- Send card form: validates the card payload, allows selecting multiple destinations, and sends each card individually.
- Sent cards modal: displays recent send/delete activity and supports deleting previously sent cards.
- Uploaded images modal: lists uploaded images and exposes public links that can be copied or opened.
- Bot mode modal: lets the user switch outbound sends from "send as me" to "send as this bot".

## Local development

Install dependencies and start the Vite dev server:

```bash
npm install
npm run dev
```

The frontend runs at `http://localhost:4000/cardblaster/`.

For local development, this app expects the backend to be running at `http://localhost:3000`. Vite proxies these routes there:

- `/api`
- `/auth`

That means browser code should call backend endpoints with root-relative paths such as:

- `/api/v1/user/details`
- `/api/v1/user/rooms`
- `/api/v1/card`
- `/api/v1/images`
- `/auth/login`
- `/auth/logout`

Using relative paths like `api/v1/...` will break when the frontend is served under `/cardblaster/`.

## Frontend architecture notes

- Tooling: Vite
- UI: React 18 with React Bootstrap
- Entry point: [src/main.js](/Users/dchosnek/Documents/gitrepos/card-blaster-frontend/src/main.js)
- API wrapper: [src/lib/api.js](/Users/dchosnek/Documents/gitrepos/card-blaster-frontend/src/lib/api.js)
- Static public base path: `/cardblaster/`

The frontend is intentionally thin. Most application state comes from the backend, and the frontend mostly handles:

- form entry and client-side validation
- modal visibility and basic UI state
- calling named helper functions in `src/lib/api.js`
- rendering backend responses

## Adaptive Card validation

The send form does a lightweight client-side validation pass with `joi` before enabling submission. The validation expects an Adaptive Card payload with a schema URI, `type`, `version`, and `body`.

This is only a UI convenience. The backend should still be treated as the final authority for request validation and Webex API error handling.

## Images

The image upload flow exists because image elements in Adaptive Cards need a publicly reachable URL. This app uploads an image through the backend, then shows the resulting public link so it can be pasted into the card JSON.

Uploaded image links are intended to be publicly reachable. Do not upload confidential or sensitive images unless that is an explicitly acceptable deployment choice.

## Base path

The app is configured with a base path of `/cardblaster/` in `vite.config.js`.
If this app is deployed at the root of a web server instead, update the `base` setting there.

## Production build

Create a production build with:

```bash
npm run build
```

Vite writes the compiled output to `dist/`. That directory is generated build output and is ignored by git.
