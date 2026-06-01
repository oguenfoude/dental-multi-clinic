# Medical Clinic Landing Page Platform

Reusable premium landing page system for doctors, clinics, dental centers, dermatology clinics, physiotherapy centers, and private medical practices.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Light and dark mode with persisted preference
- English and Arabic with dynamic `dir` switching
- Config-driven clinic rendering

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the default clinic or:

- `http://localhost:3000/dr-ahmed`
- `http://localhost:3000/dr-mohamed`
- `http://localhost:3000/dental-center`

## Add A Clinic

Create a new config file in `src/config/clinics/` using the `ClinicConfig` type. The platform sections read from the config, so page components do not need to change.

Each clinic supports:

- Clinic and doctor identity
- Hero, about, services, doctor profile, gallery, testimonials, FAQ, and contact content
- Logo, favicon, image assets, SEO metadata, structured data, and theme colors
- English and Arabic content for every visible text field

## Quality Commands

```bash
npm run typecheck
npm run lint
npm run build
```
