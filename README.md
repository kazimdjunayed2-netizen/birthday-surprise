# Golden Birthday Surprise

A mobile-first React/Vite birthday experience using the uploaded portrait at `public/your-photo.jpg`.

## Run locally
1. Install Node.js (18+).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.

## Build
Run `npm run build`. The production site is written to `dist/`.

## Publish a public link (free options)
- **Netlify:** create a new site from this folder or drag the generated `dist/` folder into Netlify Drop.
- **Vercel:** import the project folder/repository; Vercel detects Vite automatically.

After publishing, copy the public URL and share it. Visitors do not need an account.

## Change the portrait
Replace `public/your-photo.jpg` with another image using the same filename, then rebuild. During the reveal, the visitor can also use **CHANGE PHOTO** to preview a different image on their own device.

## Notes
- The countdown begins only after the visitor clicks the button.
- Sound is opt-in and starts only after the sound control is tapped (browser autoplay rules).
- The experience is client-side; no visitor account or backend is required.
