// Checks the mod in one go: types, tests on every given version of Claude Code, manifests, and texts with no Arabic.
//
//   node check.mjs [claude-program ...]      default: CLAUDE_BIN, then claude on PATH
//
// No model and no account: it runs only `claude plugin test` and `claude plugin validate`. Exit code 1 when one fails.

import { spawn } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const tmp = join(root, '.tmp')
const programs = process.argv.slice(2).length > 0 ? process.argv.slice(2) : [process.env.CLAUDE_BIN ?? 'claude']

// Nothing of the person's own Claude Code gets in, and its config folder is never touched.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(CLAUDE|ANTHROPIC)/.test(name)))
env.CLAUDE_CONFIG_DIR = join(tmp, 'check-config')
env.npm_config_cache = join(tmp, 'npm-cache')
mkdirSync(env.CLAUDE_CONFIG_DIR, { recursive: true })

const run = (name, command) =>
  new Promise(resolve => {
    const child = spawn(command, { cwd: root, env, shell: true })
    let text = ''
    child.stdout.on('data', data => (text += data))
    child.stderr.on('data', data => (text += data))
    child.on('close', code => resolve({ name, code, text }))
  })

/** Claude Code writes the API's types beside a mod that it loads, so any run of `tui.py` leaves a copy. */
const newestTypes = () => {
  const runs = join(tmp, 'runs')
  if (!existsSync(runs)) return undefined

  return readdirSync(runs)
    .map(name => join(runs, name, 'mods', 'mod', '.claude-plugin', 'types', 'claude-code', 'index.d.ts'))
    .filter(existsSync)
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]
}

// The report of `/arabic-debug` names the version, and the mod reads no file to find it.
const { version } = JSON.parse(readFileSync(join(root, 'mod', '.claude-plugin', 'plugin.json'), 'utf8'))
const isSameVersion = readFileSync(join(root, 'mod', 'hooks', 'strings', 'debug.ts'), 'utf8').includes(`version = '${version}'`)
if (!isSameVersion) console.log(`FAIL version: plugin.json says ${version}, and strings/debug.ts says another`)

const jobs = programs.flatMap(program => [
  run(`tests, ${program}`, `"${program}" plugin test mod`),
  run(`manifests, ${program}`, `"${program}" plugin validate .`),
])

// A copy, because a run that starts now would take the file away.
const types = join(tmp, 'claude-code.d.ts')
const newest = newestTypes()
if (newest !== undefined) copyFileSync(newest, types)
if (!existsSync(types)) {
  console.log('SKIP types: run tui.py with --mod mod once, which leaves the type files.')
} else {
  const options = {
    target: 'es2023', lib: ['es2023'], types: [], module: 'esnext', moduleResolution: 'bundler', strict: true,
    noUncheckedIndexedAccess: true, noUnusedLocals: true, noEmit: true, skipLibCheck: true,
    jsx: 'react', jsxFactory: 'h', jsxFragmentFactory: 'Fragment',
  }
  const config = join(tmp, 'tsconfig.check.json')
  writeFileSync(config, JSON.stringify({ compilerOptions: options, include: [types, '../mod/hooks', '../mod/tests', '../mod/types'] }))
  jobs.push(run('types', `npx --yes -p typescript@5 tsc -p "${config}"`))
}

let hasFailed = !isSameVersion
for (const { name, code, text } of await Promise.all(jobs)) {
  const isOk = code === 0
  hasFailed ||= !isOk
  const note = /^\s*\d+ pass$/m.exec(text)?.[0].trim() ?? ''
  console.log(`${isOk ? 'OK  ' : 'FAIL'} ${name} ${note}`)
  if (!isOk) console.log(text.split('\n').filter(line => !line.startsWith('(pass)')).join('\n').slice(0, 4000))
}

// A list to read, not a failure: some collected texts are names and values that need no Arabic.
if (existsSync(join(tmp, 'collected', 'render.json'))) {
  const missing = await run('missing', `node "${join(root, 'code', 'missing.mjs')}" --counts`)
  console.log(missing.text.trim())
}
process.exitCode = hasFailed ? 1 : 0
