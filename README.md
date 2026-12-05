# Sri Shiva Driving School

React + Vite + Tailwind CSS responsive landing page.

This project uses Rollup's official WebAssembly package through an npm override and Tailwind 3's PostCSS integration for compatibility with Windows systems that restrict native Node addons. Keep the override in `package.json` when updating dependencies.

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run preview` to preview it.

## Staff login

Open `http://localhost:5173/#login` or use **Login** in the navbar. Sign in using an existing Django staff account. The page authenticates against `/api/auth/login/` and supports server-side sign out. It displays an account confirmation after login; a management dashboard is not included.

Start the Django backend in another terminal:

```powershell
cd "D:\Projects\Driving schooltwo\Backend"
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8011
```

Vite forwards `/api` requests to port 8011 during development. For deployment, configure a same-origin `/api` reverse proxy or set `VITE_API_BASE_URL` to your backend URL and add your frontend origin to `DRIVEZONE_CORS_ORIGINS`.

Components live in `src/components`: Navbar, Hero, Features, Courses, About, Testimonials, Footer, and BookingModal. Shared styles and Tailwind theme tokens are in `src/index.css`.

The booking form stores enquiries locally in the browser; connect it to your backend before accepting real enquiries. Learner stories are marked as illustrative. Replace them with approved real reviews and add the school's contact details before launch. Photos load from Unsplash and fonts from Google Fonts, requiring an internet connection.
