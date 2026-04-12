# Card Blaster for Webex frontend

React.js single-page app for communicating with the Card Blaster backend to send adaptive cards for Webex on your behalf. The backend code is located [here](https://github.com/dchosnek/card-blaster-backend).

## Local development

Install dependencies and start the Vite dev server:

```bash
npm install
npm run dev
```

The frontend runs at `http://localhost:4000/cardblaster`.
The backend is expected at `http://localhost:3000`, and Vite proxies `/api` and `/auth` there in development.

## Base path

The app is configured with a base path of `/cardblaster/` in `vite.config.js`.
If this app is deployed at the root of a web server instead, update the `base` setting there.
