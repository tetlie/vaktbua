# Vaktbua

The public website for Vaktbua, a concert venue and club in Kristiansand. The Next.js App Router renders the Norwegian website and hosts Sanity Studio at `/studio`.

## Local development

Use Node.js 24 and npm. From a fresh checkout run

```sh
npm ci
cp .env.example .env.local
```

Fill in the public project ID and dataset for the intended Sanity project. Keep the API version pinned unless you have checked the effect on queries. Use the public site origin for `NEXT_PUBLIC_BASE_URL` in production. Values prefixed with `NEXT_PUBLIC_` are public. Never put a token there.

Start the site with `npm run dev` and open [localhost:3000](http://localhost:3000). The website reads published documents from the configured dataset. Studio requires an authorized Sanity account and an allowed origin. Publishing from Studio changes that dataset even when running locally.

## Project layout

- `app/(user)` contains the home page, event listing, event details and CMS pages.
- `app/(admin)` mounts Studio. The document types live in `sanity/schemas` and the Studio navigation lives in `sanity/deskStructure.ts`.
- `sanity/lib/client.ts` configures the Sanity client. The public pages use 60-second revalidation.
- `lib/urlFor.ts` builds image URLs. The custom Next.js loader in `sanity/lib/imageLoader.ts` sends responsive sizing requests to the Sanity CDN.
- `sanity/queries` holds named GROQ queries. Run `npm run typegen` after schema or query changes and commit `sanity.types.ts`. The intermediate `schema.json` stays local.
- `lib/dateFormatter.ts` displays Oslo time and calculates Monday-based weeks. Store event starts as Sanity datetimes without a manual time shift.
- The event archive loads 20 past events per page. Only upcoming events are prebuilt.
- `tests` contains local tests run by the Node.js test runner.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run format:check
```

GitHub Actions runs lint, route generation, TypeScript and tests on pull requests and pushes to main. Run `npm run format` to apply Prettier.

Use `npm run build` and `npm start` for a production build. Building requires read access to the configured dataset. Check the Vercel preview on mobile and desktop, including an event detail, image loading and an unknown path.
