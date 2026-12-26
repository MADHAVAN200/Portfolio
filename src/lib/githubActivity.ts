export const login = "MADHAVAN200";
export const profileUrl = "https://github.com/" + login;

export type Day = { date: string; count: number; level: number };
export type Calendar = { total: Record<string, number>; contributions: Day[] };
export type Commit = { sha: string; repo: string; date: string; title: string };
export type Month = { commits: Commit[]; incomplete: boolean };
export type Repository = { name: string; created: string; language: string | null };

async function read(url: string, token?: string) {
  const response = await fetch(url, {
    headers: token ? { Authorization: "Bearer " + token } : {},
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("GitHub request failed: " + response.status);
  return response.json();
}

export async function getCalendar(): Promise<Calendar> {
  const data = await read("https://github-contributions-api.jogruber.de/v4/" + login);
  if (!Array.isArray(data.contributions) || !data.contributions.length || !data.total) {
    throw new Error("Missing contribution calendar");
  }
  return data;
}

export async function getRepositories(token?: string): Promise<Repository[]> {
  const result: Repository[] = [];
  for (let page = 1; ; page++) {
    const repos = await read("https://api.github.com/users/" + login + "/repos?type=owner&per_page=100&page=" + page, token);
    if (!Array.isArray(repos)) throw new Error("Missing repositories");
    for (const repo of repos) {
      if (repo.private === false) {
        result.push({ name: repo.full_name, created: repo.created_at.slice(0, 10), language: repo.language });
      }
    }
    if (repos.length < 100) return result.sort((a, b) => b.created.localeCompare(a.created));
  }
}

// Fetch adjacent dates too. A commit's local author date can differ from its UTC search date.
export async function getCommits(month: string, token?: string): Promise<Month> {
  const [year, number] = month.split("-").map(Number);
  const date = (m: number, day: number) => new Date(Date.UTC(year, m, day)).toISOString().slice(0, 10);
  const range = date(number - 1, 0) + ".." + date(number, 1);
  const query = "author:" + login + " is:public author-date:" + range;
  const commits = new Map<string, Commit>();
  let incomplete = false;
  for (let page = 1; page <= 10; page++) {
    const params = new URLSearchParams({ q: query, sort: "author-date", order: "desc", per_page: "100", page: String(page) });
    const data = await read("https://api.github.com/search/commits?" + params, token);
    if (!Array.isArray(data.items)) throw new Error("Missing commit data");
    incomplete ||= data.incomplete_results || data.total_count > 1000;
    for (const item of data.items) {
      if (item.repository?.private !== false) continue;
      const authored = item.commit.author.date.slice(0, 10);
      if (!authored.startsWith(month)) continue;
      const repo = item.repository.full_name;
      commits.set(repo + "/" + item.sha, {
        sha: item.sha, repo, date: authored, title: item.commit.message.split(/\r?\n/)[0],
      });
    }
    if (page * 100 >= data.total_count) break;
    if (data.items.length < 100) { incomplete = true; break; }
  }
  return { commits: [...commits.values()], incomplete };
}
