# Din Mægler – projektdokumentation

# Netlify link

https://fw-dinmaegler-egil.netlify.app/


## Om projektet

Din Mægler er en boligside, hvor besøgende kan finde boliger til salg, læse om
mæglerne og kontakte virksomheden. Projektet er bygget med Next.js 16, React 19
og JavaScript/TypeScript.

## Kom i gang

Installer projektets pakker, og start derefter udviklingsserveren:

```bash
npm install
npm run dev
```

Åbn [http://localhost:3000](http://localhost:3000) i browseren. Projektet kræver
Node.js og npm.

## Sider og funktioner

| Adresse | Indhold |
| --- | --- |
| `/` | Forside med fire tilfældige boliger, tre tilfældige mæglere og nyhedsbrev. |
| `/salg` | Oversigt over boliger til salg. |
| `/salg/[slug]` | Dynamisk boligside med billeder, plantegning, boligdata, kort og favoritfunktion. |
| `/favorites` | Brugerens gemte boliger; kræver login. |
| `/maeglere` | Oversigt over alle mæglere. |
| `/maeglere/[slug]` | Dynamisk mæglerprofil med kontaktoplysninger og kontaktformular. |
| `/kontakt` | Kontaktformular, kontaktoplysninger og kort over butikken i Roskilde. |
| `/login` og `/register` | Login og oprettelse af bruger. |

Ugyldige adresser vises med projektets tilpassede 404-side.

## API-integration

API'ets grundadresse er `https://dinmaegler.up.railway.app`.

- Boliger hentes fra `GET /homes` og `GET /homes/{slug}`.
- Mæglere hentes fra `GET /agents` og `GET /agents/{slug}`.
- Billeder vises fra API'ets `/file-bucket`-sti.
- Login og registrering bruger `/auth/login` og `/auth/register`.
- Nyhedsbrevstilmeldinger sendes til `POST /subscribers`.
- Favoritter hentes fra `GET /favorites` og ændres med
  `POST /favorites/add/{homeId}` og `DELETE /favorites/remove/{homeId}`.

API-svar forventes som JSON. Fejl ved hentning vises på de relevante sider.

## Login og favoritter

Login-token gemmes i browserens `sessionStorage` under `authToken`. Favoritkald
sender tokenet som `Authorization: Bearer ...`. Favoritlisten og knapperne er
kun tilgængelige for indloggede brugere.

## Kontaktformularer

API'et har ikke et endpoint til afsendelse af kontaktbeskeder. Formularerne
åbner derfor brugerens mailprogram med modtager, emne og besked udfyldt.
Nyhedsbrevsfeltet på kontaktsiden føjes til mailen; det tilmelder ikke
automatisk brugeren.

## Projektstruktur

- `app/` indeholder sider, layouts og komponenter.
- `app/components/homes/` indeholder boligkort, boligdetaljer og favoritter.
- `app/components/agents/` indeholder mægleroversigt og profiler.
- `app/components/contact/` indeholder kontaktformular og kontaktside.
- `app/lib/` indeholder fælles API- og loginfunktioner.
- `images/` indeholder projektets lokale billeder.

## Nyttige kommandoer

```bash
npm run dev    # Start udviklingsserver
npm run lint   # Kør ESLint
npm run build  # Byg til produktion
npm run start  # Start produktionsbygget
```
