# AI Recipe Scaler App: Serving Slider and Kitchen Fractions Sketch

AI recipe scaler sketch for Next.js: paste recipe text, extract ingredients, drag a one to five hundred serving slider, and read quantities as kitchen fractions.

Full write-up: https://muhammadrauf.com/ai-recipe-scaler-servings-fractions-nextjs/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the model were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, or tests, the barrel component file is empty, and the parse route and ingredient list contain escaped template literals. Treat this as component sketch material to copy into a real application.

Flagged ingredients (salt, baking soda, baking powder, vanilla, strong spices) scale linearly until four times the original, then take a sudden fifteen percent cut. Moving from sixteen to seventeen servings on a base of four lowers the flagged total. There is no gradual taper, no per ingredient override, and yeast is not flagged at all.

Units never convert. The requirements document example of teaspoons becoming cups is not implemented, pluralisation never changes, and scaling the sample cookies to five hundred servings leaves flour in dozens of cups and salt in teaspoons. There is no weight view, no baker percentage, and no ingredient density handling.

Only ingredients are extracted. Method, pan size, temperature, bake time, and yield notes are discarded. URL import promised in the requirements document does not exist. Ranges and to taste amounts are forced to quantity zero.

The fraction formatter uses wide buckets: quantities at or below 0.1 of a unit can display as zero, 0.41 to 0.60 all display as one half, and 0.99 displays as 7/8. Eggs scale as fractions of a large egg with no weight guidance.

Credit: when no model key is configured, the fixed sample recipe name begins with the word Mock. It still needs a banner, because the ingredient rows look normal. The live model reply is trusted without schema validation, the route is open with no authentication, rate limit, or input cap, pasted text goes to an external model with no privacy note, and provider errors return raw.

## What exists

- Paste panel for raw recipe text
- Parse route returning structured ingredients, with a named mock fallback
- One to five hundred serving slider with scale factor display
- Ingredient list with fraction formatting and a large batch spice warning

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Recipe-Scaler-App.git
cd AI-Recipe-Scaler-App
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and validate parsed recipes before scaling real batches.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, runnable start.
2. Schema validation for the model reply, ranges and to taste amounts preserved.
3. Canonical amounts with unit conversion inside volume and weight families, density visible when crossing.
4. Exact grams or millilitres beside kitchen fractions, rounding tolerance flagged.
5. Gradual per ingredient scaling guidance with linear amount, suggested amount, reason, and override.
6. Whole recipe extraction: method, pan area, temperature, time, yield, holding notes.
7. Sample data banner, privacy note, route protection, typed errors, current configurable model.
8. Boundary tests: one and five hundred servings, four times crossing, tiny quantities, malformed replies.

## Testing

Needed coverage: the four times spice cliff, fraction bucket boundaries, unit conversion, missing or zero base servings, ranges, to taste items, and malformed model replies.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Fifteen percent spice cliff above four times, no taper or override
- No unit conversion, no weight view, no baker percentage
- Method, pan, temperature, and time discarded, no URL import
- Fraction buckets can erase or exaggerate small quantities
- Unvalidated model reply, open route, raw provider errors

## Contributing

See CONTRIBUTING.md. Synthetic recipes only, never production batch quantities without verified ratios.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
