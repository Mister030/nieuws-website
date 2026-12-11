# Global News Wire

Nieuwswebsite voor het vak Frontend leerjaar 2, periode 2 (React Bootstrap).
Gemaakt met React, Vite, React Bootstrap, React Router en SASS.

## Starten

```bash
npm install
npm run dev     # ontwikkelserver
npm run build   # productieversie in dist/
npm run lint    # code controleren (oxlint)
```

## Mappenstructuur

```
src/
├── assets/          afbeeldingen en het logo
├── Pages/
│   ├── Contact.jsx  pagina /contact
│   └── Home.jsx     pagina /
├── App.css          een paar regels eigen CSS
├── App.jsx          layout: navbar, <Outlet /> en footer
├── index.scss       Bootstrap-variabelen en de import van Bootstrap
└── main.jsx         de router
```

## Andere repo van dit thema

De opdracht *Gebruiken van React Bootstrap* (pagina "News articles", RBuitkomst3) is een aparte Vite-app: https://github.com/Mister030/react-bootstrap-basis

## Waar staat wat uit de opdracht?

### Opdracht: Structuur opzetten

| Stap uit de opdracht | Waar |
|---|---|
| 1. Nieuwe React-app met Vite | gemaakt met `npm create vite@latest` (template React) |
| 2. React Bootstrap, React Router en SASS installeren | `package.json`: `react-bootstrap`, `bootstrap`, `react-router-dom`, `sass` |
| 3. Mappenstructuur zoals de verwachte uitkomst | `src/assets`, `src/Pages/Home.jsx`, `src/Pages/Contact.jsx`, `App.css`, `App.jsx`, `index.scss`, `main.jsx` |

### Opdracht: Ontwikkel de basis

| Stap uit de opdracht | Waar |
|---|---|
| 1. `bootstrap.scss` importeren in `src/index.scss` | `src/index.scss`, laatste regel: `@import 'bootstrap/scss/bootstrap'` |
| 2. `src/index.scss` importeren in `src/main.jsx` | `src/main.jsx`: `import './index.scss'` |
| 3. React Router in `src/main.jsx` | `src/main.jsx`: `createBrowserRouter` en `<RouterProvider>` |
| 4. Twee routes: Home en Contact | `src/main.jsx`: `index: true` geeft Home (`/`), `path: 'contact'` geeft Contact (`/contact`) |
| 5. `src/App.jsx` als root/layout | `src/App.jsx`: navbar, `<Outlet />` voor de pagina, footer |
| 6. Verwachte uitkomst namaken | `src/Pages/Home.jsx` en `src/Pages/Contact.jsx` |
| 7. Responsive | `Row`/`Col` met `lg={9}`/`lg={3}` en `lg={8}`/`lg={4}`, navbar klapt in onder `md` |

Criteria:

- Links in de navbar werken met de router: `Nav.Link as={NavLink}`. NavLink zet zelf de class `active` op de link van de huidige pagina, dus `react-router-bootstrap` is niet nodig.
- Minder dan 20 regels CSS: `src/App.css` heeft 5 regels (vaste hoogte voor de card-afbeeldingen).
- Getest op 375, 768, 1024 en 1280 px breed: geen horizontale scrollbar.

### Opdracht: Kleur binnen de lijntjes

Alles staat in `src/index.scss`, **vóór** de import van Bootstrap. Zo gebruikt Bootstrap onze waardes in plaats van zijn eigen standaardwaardes.

| Stap uit de opdracht | Waar |
|---|---|
| 1. Eigen kleuren uit Flat UI Colors | `$primary` Pomegranate, `$secondary`/`$dark` Midnight Blue, `$success` Nephritis, `$info` Peter River, `$warning` Sun Flower, `$danger` Alizarin, `$light` Clouds |
| 2. Twee lettertypes van Google Fonts | `index.html`: link naar Google Fonts. `src/index.scss`: `$headings-font-family` (Poppins) en `$font-family-sans-serif` (Open Sans) |
| 3. Net als de verwachte uitkomst | geen randen (`$card-border-width: 0`), schaduw onder de cards (`$enable-shadows`, `$card-box-shadow`), rechte hoeken (`$enable-rounded: false`), "News" en "touch" in de primaire kleur met `text-primary` |

### Opdracht: Component library toevoegen

Gekozen library: **React Toastify** (https://fkhadra.github.io/react-toastify/).

- Meerwaarde: na het versturen van een formulier zag je eerst niets gebeuren. Nu krijgt de bezoeker een melding dat het gelukt is. React Bootstrap heeft wel een `Toast`, maar dan moet je zelf de state, de positie en het automatisch sluiten regelen. React Toastify doet dat met één regel: `toast.success('...')`.
- `src/App.jsx`: `<ToastContainer />` staat één keer in de layout, zodat elke pagina een melding kan tonen.
- `src/Pages/Home.jsx`, `Nieuwsbrief`: bij "Sign me up" verschijnt "Thanks for signing up!".
- `src/Pages/Contact.jsx`, `ContactFormulier`: bij "Submit" verschijnt een bedankje.
- Beide formulieren gebruiken `event.preventDefault()` zodat de pagina niet herlaadt, en `event.target.reset()` om de velden leeg te maken.

## Afwijkingen van de opdracht

- **`.jsx` in plaats van `.tsx`**: in de verwachte uitkomst staan `.tsx`-bestanden, maar de opdracht zelf noemt `src/App.jsx` en `src/main.jsx`. Ik gebruik JavaScript, net als in de lessen.
- **Andere foto's**: de afbeeldingen uit het voorbeeld zijn niet meegeleverd. Ik gebruik foto's van NASA (publiek domein):
  - `zonnepanelen.jpg`: zonnepanelenveld bij Kennedy Space Center (NASA, KSC-20210405-PH-NAS01_0001)
  - `robot.jpg`: Robonaut 2 in het National Air and Space Museum (NASA, NHQ202410240002)
  - `mars.jpg`: "First Humans on Mars" (NASA, PIA23302)
- **Rechte hoeken**: de uitlegpagina noemt "ronde hoeken", maar in de verwachte uitkomst (RBuitkomst7 en 8) zijn knoppen en cards recht. Ik volg de verwachte uitkomst.
- **Lint**: de huidige Vite-template gebruikt oxlint in plaats van ESLint. `npm run lint` geeft geen fouten.

## Screenshots

In `screenshots/`: de basis (`basis-home.png`, `basis-contact.png`, `basis-mobiel.png`), na het aanpassen van de kleuren (`kleur-home.png`, `kleur-contact.png`) en de meldingen van React Toastify (`toast-nieuwsbrief.png`, `toast-contact.png`).
