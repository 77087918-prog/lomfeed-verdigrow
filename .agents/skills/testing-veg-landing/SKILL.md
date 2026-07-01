---
name: testing-veg-landing
description: Test the "Sumaq Chakra" Valle Sagrado veggie e-commerce landing (src/veg/) end-to-end. Use when verifying storefront, cart, filter, or newsletter UI in this repo.
---

# Testing the Sumaq Chakra landing (src/veg/)

The landing lives in `src/veg/` and is what `src/main.tsx` currently renders (the older
vermicompost app is still in `src/app/`, untouched). It is a single-page, frontend-only
React/Vite/Tailwind app — no backend, no auth, no secrets.

## Run it locally
```bash
npm install        # if node_modules missing
npm run dev        # serves at http://localhost:5173/
```
- Node 20.18 triggers a Vite "requires 20.19+" warning but dev/build still work.
- The Vercel preview has **Deployment Protection** enabled, so it asks for a Vercel login.
  Prefer testing locally instead of fighting the preview auth.

## Primary E2E flow (proves the feature)
1. Load `/` → hero H1 "Verduras orgánicas / del Valle Sagrado / de los Incas", nav "Sumaq Chakra".
2. Products section "Recién arrancado de la tierra": default shows 8 products. Click a
   category chip (e.g. "Andinos") → grid narrows to only matching products (Andinos = 2:
   Maíz morado, Oca dorada). A broken filter would still show all 8.
3. Click the `+` on a product card → toast "<name> agregado a tu canasta" appears (bottom
   center) and the nav "Canasta" badge count increments. Add a second distinct product → badge = 2.
4. Click nav "Canasta" to open the slide-over drawer. Increment a line's qty (`+`) →
   line subtotal = qty × unit price and drawer Total = sum of line subtotals (verify the
   arithmetic, e.g. Papas S/7.50 ×2 = S/15.00). Trash icon removes a line.
5. Newsletter section "Recibe la cosecha de la semana": type an email, click "Suscribirme"
   → button label switches to "Suscrito" with a check icon.

## Tips
- The cart drawer sometimes needs the click to land squarely on the nav "Canasta" button
  (around top-right, ~y=108 when maximized). If the drawer doesn't slide in, click again.
- Use the `zoom` action to read exact price/total/badge values — they're small.
- Constraint to always re-verify: **no emojis** anywhere in the UI.
- Data (products, baskets, testimonials, categories) is all in `src/veg/data.ts`; cart
  logic in `src/veg/cart.tsx` + `src/veg/cartContext.ts`.

## Devin Secrets Needed
None — frontend-only, runs locally without credentials.
