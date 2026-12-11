# AGENTS.md: veterinary website template (Next.js)

Website for a veterinary clinic or animal hospital. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is a pure HTML and CSS version of the same page; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-fixed`, `data-8b-split`, `data-8b-enter` and `data-from`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/sections/Navigation.tsx`: `#navigation`, `.nav__sheet`, `.nav__toggle`, `.nav__close` (the CSS reads `data-hidden` on the bar and `--navigation-height` on `<html>`)
  - `components/ui/LoopSection.tsx`: `.op-first` (the CSS reads `data-loops` on `#opening`)
  - `components/ui/ContactForm.tsx`: `.ct-form`, `.ct-status`
  - scene scripts in `lib/motion/scenes.js`: `.op-shape--arch` `.op-door` `.op-second` (opening-door), `.dr-grid` `.dr-door` (doors-open), `.sp-row` (species-deal), `.pt-track` `.pt-card` (patients-track), `.ct-panel` (contact-arch)
- The coloured shapes, the arch logo mark and the coral doorway are CSS (border-radius and clip-path), not images: recolour them through the `--color-*` variables in `styles/tokens.css`.
- The second screen of the opening (the four steps on the coral arch) belongs to the same section as the first screen (`components/sections/Opening.tsx`); the arch animation measures both, so keep them together.
- Colours and fonts are variables in `styles/tokens.css`: cream page background, dark brown text and prices band, darker cream panels, grey-brown secondary text, coral buttons, arches and contact panel, blue dogs panel, mustard cats panel, rust small mammals panel, green birds and reptiles panel, pink and khaki accent shapes. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, map, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a visit buttons (`Navigation`, `Opening`, `Footer`): now `#contact`; owner's target: your online booking page, or keep them on the contact form.
- Privacy link in `Footer`: now `#contact`; owner's target: your privacy policy page.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `pet`, `species`, `reason`) sends nothing: it checks the fields, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Burrow (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (26, Unsplash: opening, clinic sides, species, services, team, patients, story, contact): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Place: North Lombard Street, Portland, Oregon, "2140 N Lombard Street, Portland, OR 97217" with a Google Maps link (`Contact`, `Footer`), "A neighbourhood clinic on North Lombard Street" (`Opening`), "On Lombard Street since 2014" (`Story`), the Willamette river (`Care`), and the title and description in `app/layout.tsx`.
- Phone 503 000 0000 and email hello@burrow.example are placeholders (opening button, `Faq`, `Contact`, `Footer`); also "texts welcome" and "text us from the car park" (`Contact`, opening step 1).
- Opening hours: "Open six days" (`Opening`), Monday to Friday 8 am to 7 pm, Saturday 9 am to 3 pm, Sunday closed (`Contact`), "Mon-Fri 8-7, Sat 9-3" (`Footer`); nights and Sundays sent to "the city's 24-hour emergency hospital" (`Faq`).
- Same-day sick visits: "four slots every day" and "call before 10 am" (`Opening`, `Care`, `Faq`).
- How a visit works: check in by text from the car, 30-minute exams on the floor, a written plan and price before any treatment, a text the next morning and free questions by text for a week (`Opening` steps).
- Prices (`Prices`): check-up $78, same-day sick visit $92, rabbit, bird or reptile exam $86 (forty minutes), vaccine $32 each, microchip $55 with lifetime registration, dental cleaning from $420, cat spay or neuter from $310, dog spay or neuter from $420, nail trim $18 without appointment; estimates with a low and a high number and a call before passing the high one.
- Payment: "work with every insurer", the claim form filled in before you leave, and bills over $500 in three monthly parts with no interest (`Faq`).
- Service schedule and promises: check-ups once a year, twice for older animals, any weekday; vaccines given during a check-up; dental patients home by the afternoon and a photo of every extracted tooth; surgery on Tuesdays and Thursdays, a nurse watching the anaesthetic, a call when they wake; home visits and goodbyes at home or in "our garden room"; a referral letter the same day (`Care`, `Team`, `Faq`).
- The building: split into separate cat and dog sides in 2018 with their own entrances and waiting rooms, shelves for carriers, a scale in the floor, a heated warm room kept at 82°F (`Doors`, `Species`, `Team`, `Story`).
- Animals seen: dogs, cats, rabbits, guinea pigs, rats, ferrets, parrots, lizards, snakes, tortoises; first shots at eight weeks (`Species`).
- Staff (`Team`, `Story`, `Species`): Dr. Martin Hale, Dr. Priya Raman, Dr. Leo Marchetti and Rosa Delgado, LVT, with their roles and histories; the portraits are stock photos and their alt texts carry these names. `Species` says "Four of our vets", `Team` says "Three vets and a head nurse".
- Patients (`Patients`): Pip, Fern, Mochi, Biscuit, Snow, Kiwi and Atlas, with their ages and treatments, "in September", "the cone comes off on the 14th" and "shared with their people's permission"; the photos are stock photos, not patients.
- History (`Story`): since 2014 in a former fish café with "a sign we never took down" and a borrowed X-ray machine; the upper floor and the split in 2018; Leo joining and the whole corner in 2023.
- Service times: "We reply within two hours while we are open" and the thank-you line "We will call you back within two hours" (`ContactForm`); "New patients are welcome" (`Contact`).
- Business name: "© 2026 Burrow Veterinary PC" (`Footer`) and "Burrow Veterinary" in the logo, title and copy.

## Known limits
- On phones the growing arch is stretched more in height than in width, so mid-scroll it reads as a tall coral door; it lands exactly on the second screen's arch.
- The service photos fold back into their small pill as a row leaves the top of the screen.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout: the small arch stays beside the headline, the visit steps stand on their own coral arch, the clinic photos and species panels sit in place, every service photo is open and the patient cards are a horizontal scroller with snap points.
- The four visit steps and the four species panels are timed for four items each: with more or fewer, retune their animation ranges in `styles/scenes/opening-door.css` and `styles/scenes/species-deal.css`.
- The building photo in `Story` shows a shop sign and street signs of the real place it was taken; replace it with a photo of your own building.
- The phone menu is a React state in `Navigation`: it needs JavaScript, and without it the links stay reachable in the footer.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Burrow left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f7efe2, `primary` or `on-surface` #1f0b08, `surface` #ebe2d3, `secondary` #6a5c53, `tertiary` #f26b45, `dog-blue` #63a4bc, `cat-mustard` #dcb155, `small-rust` #96503f, `exotic-green` #3dac91, `accent-pink` #e2a8d3, `accent-khaki` #8e8565. Fonts: `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Navigation.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
