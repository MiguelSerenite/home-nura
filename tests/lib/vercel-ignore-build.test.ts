import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const command: string = JSON.parse(readFileSync('vercel.json', 'utf8')).ignoreCommand
let repo: string
let base: string
let docs: string
let code: string
let laterDocs: string
let moved: string
let divergent: string

function git(...args: string[]) {
  return execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim()
}

function commit(path: string, contents: string) {
  writeFileSync(join(repo, path), contents)
  git('add', '--all')
  git('commit', '--quiet', '-m', path)
  return git('rev-parse', 'HEAD')
}

function ignored(head: string, previous: string | undefined) {
  git('checkout', '--quiet', '--detach', head)
  const env = { ...process.env }
  delete env.VERCEL_GIT_PREVIOUS_SHA
  if (previous !== undefined) env.VERCEL_GIT_PREVIOUS_SHA = previous
  return spawnSync('sh', ['-c', command], { cwd: repo, env, encoding: 'utf8' }).status
}

describe('Vercel documentation-only deployment gate', () => {
  beforeAll(() => {
    repo = mkdtempSync(join(tmpdir(), 'homenura-vercel-git-'))
    git('init', '--quiet')
    git('config', 'user.name', 'Build gate test')
    git('config', 'user.email', 'build-gate@example.invalid')
    for (const dir of ['scripts', 'docs', 'public']) mkdirSync(join(repo, dir))
    copyFileSync('scripts/vercel-ignore-build.sh', join(repo, 'scripts', 'vercel-ignore-build.sh'))
    base = commit('README.md', 'Base')
    commit('README.md', 'Documentation correction')
    docs = commit('docs/report.md', 'Documentation report')
    code = commit('public/guide.md', 'First published Markdown content')
    laterDocs = commit('docs/report.md', 'Another documentation update')
    git('mv', 'docs/report.md', 'public/report.md')
    git('commit', '--quiet', '-m', 'Publish an existing Markdown file')
    moved = git('rev-parse', 'HEAD')
    git('checkout', '--quiet', '--detach', base)
    divergent = commit('docs/parallel.md', 'Unrelated branch')
  })

  afterAll(() => {
    if (repo) rmSync(repo, { recursive: true, force: true })
  })

  it('skips documentation-only changes in docs/ and repository-level guides', () => {
    expect(ignored(docs, base)).toBe(0)
    expect(ignored(laterDocs, code)).toBe(0)
  })

  it('requires a build for published Markdown, even after a later documentation commit', () => {
    expect(ignored(code, docs)).toBe(1)
    expect(ignored(laterDocs, docs)).toBe(1)
    expect(ignored(moved, laterDocs)).toBe(1)
  })

  it('requires a build for missing, invalid or incomparable commits and explicitly repeated revisions', () => {
    expect(ignored(docs, undefined)).toBe(1)
    expect(ignored(docs, '')).toBe(1)
    expect(ignored(docs, 'f'.repeat(40))).toBe(1)
    expect(ignored(docs, '--not-a-commit')).toBe(1)
    expect(ignored(docs, divergent)).toBe(1)
    expect(ignored(docs, docs)).toBe(1)
  })
})
