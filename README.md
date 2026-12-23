# Strafverteidigung Markus Eisenberg · Criminal Defence Website

A German-language website for a criminal defence lawyer in Dasing near Augsburg. It helps visitors in an urgent situation understand what to do first and reach the lawyer quickly.

**Live demo:** https://e-wola.github.io/KanzleiEisenberg/

> This is a design case study. Contact details and texts are sample content, and the contact form does not send messages. Nothing on the site is legal advice.

## Pages
- **Home:** situation selector (search, arrest, summons, penalty order, charge), rights card, objection-deadline calculator, practice areas, stages of criminal proceedings, FAQ and contact form
- **Leistungen:** six practice areas with typical accusations, first steps and questions
- **Kontakt:** phone, e-mail, address, enquiry form with callback time
- **Impressum, Datenschutz**

## Features
- Shows what to do and what to avoid for five urgent situations
- Calculates the last day to object to a penalty order, including weekends and Bavarian public holidays
- A "my rights" card that can be saved as an image or printed
- Responsive from 320 px, respects the reduced-motion setting
- No cookies or tracking; fonts served locally

## Run it locally
```bash
node build.mjs
php -S localhost:8880 -t site src/router.php
```

## Credits
Fonts Schibsted Grotesk and Public Sans (SIL Open Font License). Photographs and logo are AI-generated and do not show real people or cases.
