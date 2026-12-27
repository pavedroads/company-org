import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { readYaml } from '../programs/files.ts'

const ROOT = join(import.meta.dirname, '..'), read = (file: string) => readFileSync(join(ROOT, file), 'utf8')
const pages = readdirSync(join(ROOT, 'docs')).filter(name => name.endsWith('.md'))
/** Folders whose README has a line for each file. A folder inside counts as one, but for the rules: they get a line each. */
const FOLDERS = { settings: ['', 'rules/'], programs: [''] }

/** The names that GitHub gives to the headings of a page. */
const headings = (page: string) => [...read(page).matchAll(/^#+ (.+)$/gm)].map(([, title]) => title!.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replaceAll(' ', '-'))

test('no page leads into nothing', () => {
  for (const page of ['README.md', ...Object.keys(FOLDERS).map(folder => `${folder}/README.md`), ...pages.map(name => `docs/${name}`)]) {
    for (const [, to = '', heading] of read(page).matchAll(/\]\((?!https?:)([^)#]*)(?:#([^)]+))?\)/g)) {
      const there = to ? join(dirname(page), to) : page
      assert.ok(existsSync(join(ROOT, there)), `${page} leads to ${to}`)
      if (heading) assert.ok(headings(there).includes(heading), `${page} leads to ${there}#${heading}, and there is no such heading`)
    }
  }
})

test('every page stands in the list', () => {
  for (const page of pages.filter(name => name !== 'README.md')) assert.ok(read('docs/README.md').includes(`(${page})`), page)
})

test('the README of a folder has a line for each file, and for no other', () => {
  for (const [folder, inside] of Object.entries(FOLDERS)) {
    const there = inside.flatMap(at => readdirSync(join(ROOT, folder, at)).map(name => at + name)).filter(name => name !== 'README.md').sort()
    assert.deepEqual([...read(`${folder}/README.md`).matchAll(/^\| \[`[^`]+`\]\(([^)]+)\)/gm)].map(([, file]) => file).sort(), there, `${folder}/README.md`)
  }
})

/** What the drawing of our Apps calls a right. On the left is GitHub's word for it, as in apps.yaml. */
const DRAWN: Record<string, string> = {
  contents: 'code', pull_requests: 'pull requests', workflows: 'workflows', issues: 'issues', deployments: 'deployments', checks: 'checks', actions: 'runs', attestations: 'proofs',
  members: 'members', organization_projects: 'boards', administration: 'repository settings', pages: 'pages', organization_administration: 'organisation settings',
  organization_personal_access_tokens: 'the list of personal tokens', organization_personal_access_token_requests: 'who asks for one'
}

test('the drawing of our Apps says what each one may do, and where it is installed', () => {
  const file = 'docs/drawings/apps.drawio', boxes = new Map<string, { lines: string[], also: string }>(), arrows: string[][] = []
  for (const [shape] of read(file).matchAll(/<(?:mxCell|UserObject|object)\b[^>]*>/g)) {
    const of = (name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(shape)?.[1] ?? ''
    if (of('source')) arrows.push([of('source'), of('target')])
    else boxes.set(of('id'), { lines: (of('label') || of('value')).replace(/&lt;(br|\/div).*?&gt;/g, '\n').replace(/&lt;.*?&gt;/g, '').split('\n').map(line => line.trim()).filter(Boolean), also: of('also') })
  }
  const apps = readYaml('settings/apps.yaml', read('settings/apps.yaml')).value as { name: string, may: Record<string, string>, sits: string }[]
  // An App has an arrow from whoever works with it, and one to where it is installed.
  const drawn = [...boxes].filter(([id]) => arrows.some(([, to]) => to === id) && arrows.some(([from]) => from === id))
  assert.deepEqual(drawn.map(([, { lines }]) => lines[0]).sort(), apps.map(app => app.name).sort(), `${file} does not show the Apps of apps.yaml`)
  for (const { name, may, sits } of apps) {
    const [id, { lines }] = drawn.find(([, box]) => box.lines[0] === name)!
    const says = (word: string) => lines.filter(line => line.startsWith(`${word} `)).flatMap(line => line.slice(word.length + 1).split(', ')).sort()
    const rights = (reads: boolean) => Object.entries(may).filter(([, right]) => (right === 'read') === reads).map(([right]) => DRAWN[right] ?? right).sort()
    assert.deepEqual([says('writes'), says('reads')], [rights(false), rights(true)], `${file}: what ${name} may do is not as in apps.yaml`)
    const where = arrows.filter(([from]) => from === id).map(([, to]) => { const box = boxes.get(to!)!; return box.also || box.lines[0] })
    assert.deepEqual(where, [{ everywhere: 'In every repository', nowhere: 'Installed nowhere' }[sits] ?? sits.replace(/^in /, '').split(/, | and /).join(' ')], `${file}: where ${name} is installed is not as in apps.yaml`)
  }
})

test('each of our Apps has its icon: to change, to give to GitHub, and in the drawing', () => {
  const apps = readYaml('settings/apps.yaml', read('settings/apps.yaml')).value as { name: string }[], at = 'settings/icons'
  assert.deepEqual(readdirSync(join(ROOT, at)).sort(), apps.flatMap(({ name }) => [`${name}.png`, `${name}.svg`]).sort(), `${at} has a .svg and a .png for each App, and nothing else`)
  const drawing = read('docs/drawings/apps.drawio')
  for (const { name } of apps) {
    const png = readFileSync(join(ROOT, at, `${name}.png`))
    assert.deepEqual([png.toString('latin1', 1, 4), png.readUInt32BE(16), png.readUInt32BE(20)], ['PNG', 512, 512], `${name}.png is a picture of 512 by 512`)
    assert.ok(drawing.includes(readFileSync(join(ROOT, at, `${name}.svg`)).toString('base64')), `the drawing of our Apps shows another picture than ${name}.svg`)
  }
})
