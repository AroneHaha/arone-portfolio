import { cacheLife } from "next/cache";
import snapshot from "./contributions-2026.json";

const USER = "AroneHaha";
const levels: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};
const query = `{user(login:"${USER}"){contributionsCollection(from:"2026-01-01T00:00:00Z",to:"2026-12-31T23:59:59Z"){contributionCalendar{weeks{contributionDays{contributionLevel}}}}}}`;

type Response = {
  data?: { user?: { contributionsCollection: { contributionCalendar: { weeks: { contributionDays: { contributionLevel: string }[] }[] } } } };
};

// Days after today would be empty columns at the end; GitHub's own graph stops at today, so this does too.
// shortcut: "today" is the UTC date, so for the first 8 hours of a Philippine day the newest column lags a day.
function upToToday(weeks: number[][]): number[][] {
  let left = Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 86_400_000) + 1; // days so far, today included
  return weeks
    .map((w) => {
      const kept = w.slice(0, Math.max(0, left));
      left -= w.length;
      return kept;
    })
    .filter((w) => w.length > 0);
}

// 2026 contribution levels (0 to 4) up to today, one array per week, from GitHub's GraphQL API.
// Cached on the server and refetched in the background about once an hour (cacheLife "hours").
// Without GITHUB_TOKEN, or if GitHub fails, it shows the saved snapshot (refresh steps in data/README.md).
export async function getContributions(): Promise<number[][]> {
  "use cache";
  cacheLife("hours");
  return upToToday(await fetchWeeks());
}

async function fetchWeeks(): Promise<number[][]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return snapshot;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const json: Response = await res.json();
    const weeks = json.data?.user?.contributionsCollection.contributionCalendar.weeks;
    if (!weeks) throw new Error("GitHub returned no calendar");
    return weeks.map((w) => w.contributionDays.map((d) => levels[d.contributionLevel] ?? 0));
  } catch (err) {
    console.error("Contribution grid: using the saved snapshot.", err);
    return snapshot;
  }
}
