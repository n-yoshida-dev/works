// llms.txt の作品の行に出す要約（src/lib/project-summary.ts の projectIndexSummary）を確かめる。
// コードを AI が書いた作品には備考を、公開サイトのある作品には URL を、この順で続ける
import { describe, it, expect } from 'vitest';
import {
  projectIndexSummary,
  projectPath,
  publicRepoUrl,
  AI_CODED_NOTE,
  roleRows,
} from '../src/lib/project-summary.ts';

describe('作品の詳細ページのパス', () => {
  it('tool は /tools、system は /systems、app は /projects の下に置く', () => {
    expect(projectPath('mail-triage', { kind: 'system' })).toBe('/systems/mail-triage');
    expect(projectPath('claude-plugins', { kind: 'tool' })).toBe('/tools/claude-plugins');
    expect(projectPath('orgflow', { kind: 'app' })).toBe('/projects/orgflow');
  });
});

describe('サイトに出すリポジトリの URL', () => {
  const repo = 'https://github.com/n-yoshida-dev/example';

  it('Private の作品は URL を出さない（開くと 404 になるため）', () => {
    expect(publicRepoUrl({ visibility: 'private', repo })).toBeUndefined();
  });

  it('Public と Archive の作品は URL をそのまま出す', () => {
    expect(publicRepoUrl({ visibility: 'public', repo })).toBe(repo);
    expect(publicRepoUrl({ visibility: 'archived', repo })).toBe(repo);
  });

  it('repo を書いていなければ、どの公開状態でも出さない', () => {
    expect(publicRepoUrl({ visibility: 'public' })).toBeUndefined();
  });
});

describe('llms.txt の作品の行の要約', () => {
  const summary = '学習ログを AI に読ませて理解度を判定する。';
  const site = 'https://example.com/app/';

  it('分担の 1 行も公開サイトも無い作品は、要約だけ', () => {
    expect(projectIndexSummary({ summary, vibeCoding: false })).toBe(summary);
  });

  it('コードを AI が書いた作品は、要約の後ろに分担の 1 行が付く', () => {
    expect(projectIndexSummary({ summary, vibeCoding: true })).toBe(`${summary}${AI_CODED_NOTE}。`);
  });

  it('公開サイトのある作品は、要約の後ろに URL が付く', () => {
    expect(projectIndexSummary({ summary, vibeCoding: false, site })).toBe(
      `${summary} Live site: ${site}`,
    );
  });

  it('両方ある作品は、分担の後ろに URL が付く', () => {
    expect(projectIndexSummary({ summary, vibeCoding: true, site })).toBe(
      `${summary}${AI_CODED_NOTE}。 Live site: ${site}`,
    );
  });
});

describe('作品ごとの分担', () => {
  it('決めたこと・AI に任せたこと・自分で確かめたことの順に並べる', () => {
    const rows = roleRows({ decided: 'あ', ai: 'い', checked: 'う' });
    expect(rows.map((r) => r.label)).toEqual([
      '自分で決めたこと',
      'AI に任せたこと',
      '自分で確かめたこと',
    ]);
    expect(rows.map((r) => r.text)).toEqual(['あ', 'い', 'う']);
  });
});
