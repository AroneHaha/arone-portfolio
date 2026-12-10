# data/

All portfolio copy lives here: `site.ts` (name, intro, contact, sections) and `projects.ts` (project cards).

## The contribution grid

The grid fetches your 2026 contributions from GitHub's API on the server (`data/contributions.ts`) and refetches them in the background about once an hour. That needs a token:

1. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Set "Repository access" to "Public repositories (read-only)" and add no permissions: public contribution data needs none. Pick an expiry and set a reminder to renew it.
2. Add it to `frontend/.env.local` as `GITHUB_TOKEN=github_pat_...` and to your host's environment variables (Vercel: Project → Settings → Environment Variables). Never commit it; it has no `NEXT_PUBLIC_` prefix, so it stays on the server.
3. Restart the dev server.

Without the token, or if GitHub is down, the grid shows `contributions-2026.json`, a saved snapshot (one array per week). To refresh that snapshot by hand, from `frontend/`:

```sh
gh api graphql -f query='{user(login:"AroneHaha"){contributionsCollection(from:"2026-01-01T00:00:00Z",to:"2026-12-31T23:59:59Z"){contributionCalendar{weeks{contributionDays{contributionLevel}}}}}}' \
  --jq '.data.user.contributionsCollection.contributionCalendar.weeks | map(.contributionDays | map({NONE:0,FIRST_QUARTILE:1,SECOND_QUARTILE:2,THIRD_QUARTILE:3,FOURTH_QUARTILE:4}[.contributionLevel]))' \
  > data/contributions-2026.json
```

## Connecting the contact form (Web3Forms)

1. Get a free access key at https://web3forms.com using markaronedc@gmail.com (messages go to that inbox).
2. Create `frontend/.env.local` with:

   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
   ```

3. Restart `npm run dev`. On Vercel, add the same variable under Project → Settings → Environment Variables and redeploy.

Until the key is set, pressing "Send message" says the form isn't connected yet and shows the email address instead. Nothing is sent.
