// 한국어 설명이 없는 레포·스타를 찾아 이슈 본문을 출력한다. 빠진 것이 없으면 아무것도 출력하지 않는다.
import { findRepoSummary } from '../src/lib/repo-summaries.ts';

const USERNAME = 'Archibald1948';

interface Repo {
  full_name: string;
  html_url: string;
  description: string | null;
}

async function fetchAll(kind: 'repos' | 'starred'): Promise<Repo[]> {
  const token = process.env.GITHUB_TOKEN;
  const all: Repo[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/${kind}?per_page=100&page=${page}`,
      { headers: token ? { Authorization: `Bearer ${token}` } : {} },
    );
    if (!res.ok) throw new Error(`Failed to fetch ${kind}: ${res.status}`);
    const repos = (await res.json()) as Repo[];
    all.push(...repos);
    if (repos.length < 100) return all;
  }
}

function section(title: string, repos: Repo[]): string[] {
  const missing = repos.filter((repo) => !findRepoSummary(repo));
  if (missing.length === 0) return [];
  return [
    `### ${title} ${missing.length}개`,
    ...missing.map((repo) => `- [${repo.full_name}](${repo.html_url})`),
    '',
  ];
}

const [repos, starred] = await Promise.all([
  fetchAll('repos'),
  fetchAll('starred'),
]);
const sections = [...section('레포지토리', repos), ...section('스타', starred)];

if (sections.length > 0) {
  console.log(
    [
      '아래 카드에 한국어 설명이 없습니다.',
      '',
      ...sections,
      'Claude Code에서 "새 레포 설명 채워 줘"라고 하면 됩니다. 모두 채우면 다음 점검 때 이 이슈는 자동으로 닫힙니다.',
    ].join('\n'),
  );
}
