# data/

All portfolio copy lives here: `site.ts` (name, intro, contact, sections) and `projects.ts` (project cards).

## Refreshing the contribution grid

`contributions-2026.json` is a snapshot of GitHub contribution levels (0–4) per week, one array per week. To refresh it, from `frontend/`:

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
