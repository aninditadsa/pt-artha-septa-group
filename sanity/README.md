Sanity setup (quick start)

1. Install Sanity CLI (if not installed):

   ```bash
   npm install -g @sanity/cli
   # or
   npx sanity init
   ```

2. Create a new Sanity project (or use existing):

   ```bash
   sanity init --create-project
   ```

3. Copy the schema file `sanity/schemas/siteConfig.ts` into your Studio `schemas` folder and add it to the schema index.

4. Deploy the Studio or use hosted Sanity Studio. After creating the project, get the `projectId` and `dataset`.

5. Add environment variables to Vercel (Project Settings → Environment Variables):

   - `NEXT_PUBLIC_SANITY_PROJECT_ID` — your Sanity project id
   - `NEXT_PUBLIC_SANITY_DATASET` — dataset name (e.g. `production`)
   - `SANITY_READ_TOKEN` (optional for secure read on server side)

6. In the Next.js app you can fetch the site config using the helper in `lib/sanity.ts`.

7. Migrate existing content (manually create a `siteConfig` document in Sanity Studio or write an import script using `@sanity/import`/`@sanity/client`).
