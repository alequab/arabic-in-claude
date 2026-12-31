// How many tokens Arabic and English take with Claude. No API and no key: the numbers are the `usage` that Claude Code writes
// in its transcripts. It prints numbers alone, never a text of a chat.
//
//   node tokens.mjs [number]          the replies in the chats of this computer (default: all transcripts, about 1 GB a second)
//   node tokens.mjs ask               the prompts of the test, to give to subagents (Agent tool, subagent_type Explore)
//   node tokens.mjs answers           what the subagents' answers took, by effort level and question, against the English one
//   node tokens.mjs files <agent>     the exact size of each file that a subagent read alone, one `cat` for each message
//
// The visible reply is output_tokens - thinking_tokens, and the thinking is shown apart. The questions are in tokens.json, the
// instruction is the mod's own.

import { closeSync, openSync, readFileSync, readSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'

const transcripts = join(homedir(), '.claude', 'projects')
const WORKERS = 5

const letters = (text, script) => (text.match(new RegExp(`(?=\\p{Script=${script}})\\p{L}`, 'gu')) ?? []).length
const words = text => (text.match(/(?:(?=\p{Script=Arabic})[\p{L}\p{M}\u0640])+|\p{Script=Latin}+(?:['’]\p{Script=Latin}+)*|\p{Nd}+/gu) ?? []).length
const sum = (list, of) => list.reduce((total, one) => total + of(one), 0)

/** One reply can be spread over several rows. Each row tells of the whole, so the largest number is the one that counts. */
const add = (replies, { message: m, effort, isApiErrorMessage }) => {
  if (m === undefined || isApiErrorMessage === true || m.model === '<synthetic>') return
  const reply = replies.get(m.id) ?? { id: m.id, model: m.model, out: 0, thinking: 0, asked: 0, text: '', calls: [] }
  const { usage: u } = m
  reply.out = Math.max(reply.out, u.output_tokens)
  reply.thinking = Math.max(reply.thinking, u.output_tokens_details?.thinking_tokens ?? 0)
  reply.asked = u.input_tokens + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0)
  reply.stop = m.stop_reason ?? reply.stop
  reply.effort = effort ?? reply.effort ?? 'unknown'
  for (const block of m.content) {
    if (block.type === 'text') reply.text += block.text
    if (block.type === 'tool_use') reply.calls.push(block.input)
  }
  replies.set(m.id, reply)
}

/** A transcript can be larger than a string may be, so it is read in parts. */
const eachRow = (path, take) => {
  const file = openSync(path, 'r')
  const part = Buffer.allocUnsafe(1 << 24)
  let rest = Buffer.alloc(0)
  for (let got = readSync(file, part); got > 0; got = readSync(file, part)) {
    const data = Buffer.concat([rest, part.subarray(0, got)])
    let start = 0
    for (let end = data.indexOf(10); end !== -1; end = data.indexOf(10, start)) {
      const line = data.subarray(start, end)
      start = end + 1
      if (!line.includes('"type":"assistant"')) continue
      try {
        const row = JSON.parse(line.toString('utf8'))
        if (row.type === 'assistant') take(row)
      } catch {} // a line that was cut when the program ended
    }
    rest = Buffer.from(data.subarray(start))
  }
  closeSync(file)
}

const find = (folder, name) => readdirSync(folder, { recursive: true }).map(String).filter(name).map(path => join(folder, path))

if (!isMainThread) {
  const found = []
  for (const path of workerData) {
    const replies = new Map()
    // What subagents write is not read by the person, and the test of this tool is among it.
    eachRow(path, row => row.isSidechain || add(replies, row))
    for (const { id, model, out, thinking, text, calls, stop } of replies.values()) {
      const arabic = letters(text, 'Arabic')
      const latin = letters(text, 'Latin')
      // Prose alone: code, tables and addresses cost the same in both languages.
      if (calls.length > 0 || stop !== 'end_turn' || arabic + latin < 40 || /```|\|\s*:?-{2,}|https?:/.test(text)) continue
      found.push({ id, model, tokens: out - thinking, arabic, latin, words: words(text) })
    }
  }
  parentPort.postMessage(found)
} else {
  const [what = '', which = ''] = process.argv.slice(2)
  if (what === 'ask' || what === 'answers') await test(what)
  else if (what === 'files') files(which)
  else await chats(Number(what) || Infinity)
}

async function chats(newest) {
  const all = find(transcripts, path => path.endsWith('.jsonl')).map(path => ({ path, ...statSync(path) }))
  const chosen = all.sort((a, b) => b.mtimeMs - a.mtimeMs).slice(0, newest).sort((a, b) => b.size - a.size)
  const shares = Array.from({ length: WORKERS }, () => ({ size: 0, paths: [] }))
  for (const { path, size } of chosen) {
    const least = shares.reduce((a, b) => (a.size <= b.size ? a : b))
    least.size += size
    least.paths.push(path)
  }
  const parts = await Promise.all(shares.map(({ paths }) => new Promise((done, failed) => {
    new Worker(new URL(import.meta.url), { workerData: paths }).on('message', done).on('error', failed)
  })))
  // A copy of a conversation holds the same replies again.
  const replies = [...new Map(parts.flat().map(reply => [reply.id, reply])).values()]
  const kinds = { English: r => r.arabic === 0, Arabic: r => r.arabic >= 0.8 * (r.arabic + r.latin) }
  const rows = [...new Set(replies.map(r => r.model))].sort().flatMap(model => Object.entries(kinds).flatMap(([language, is]) => {
    const some = replies.filter(r => r.model === model && is(r))
    const tokens = sum(some, r => r.tokens)

    return some.length < 5 ? [] : [{ model, language, replies: some.length, 'tokens a word': +(tokens / sum(some, r => r.words)).toFixed(2), 'tokens a letter': +(tokens / sum(some, r => r.arabic + r.latin)).toFixed(2) }]
  }))
  console.log(`${chosen.length} transcripts, ${replies.length} replies in prose`)
  console.table(rows)
}

/** What a subagent was asked. It stands near the start, so the rest of a long transcript is not read for it. */
function asked(path) {
  const file = openSync(path, 'r')
  const start = Buffer.alloc(1 << 19)
  const got = readSync(file, start)
  closeSync(file)
  const line = start.toString('utf8', 0, got).split('\n').slice(0, -1).find(row => row.includes('"type":"user"'))
  if (line === undefined) return undefined
  const { content } = JSON.parse(line).message

  return (typeof content === 'string' ? content : content.map(({ text = '' }) => text).join('')).trim()
}

async function test(what) {
  const { briefInstruction } = await import('../mod/hooks/strings/asking.ts')
  const { ask, questions } = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'))
  const prompts = ({ en, ar }) => ({ English: `${en}\n\n${ask.en}`, Arabic: `${ar}\n\n${ask.ar}`, brief: `${briefInstruction}\n\n${ar}\n\n${ask.ar}` })
  if (what === 'ask') {
    for (const [name, question] of Object.entries(questions)) for (const [arm, prompt] of Object.entries(prompts(question))) console.log(`--- ${name}, ${arm}\n${prompt}\n`)

    return
  }
  const wanted = new Set(Object.values(questions).flatMap(question => Object.values(prompts(question))))
  // How much Claude thinks depends on the effort level, so the answers of each level stand apart.
  const levels = new Map()
  for (const path of find(transcripts, path => /subagents[\\/]agent-[^\\/]*\.jsonl$/.test(path))) {
    const prompt = asked(path)
    if (!wanted.has(prompt)) continue
    const replies = new Map()
    eachRow(path, row => add(replies, row))
    const last = [...replies.values()].at(-1)
    if (last?.stop !== 'end_turn' || last.calls.length > 0) continue
    const answers = levels.get(last.effort) ?? new Map()
    answers.set(prompt, [...(answers.get(prompt) ?? []), last])
    levels.set(last.effort, answers)
  }
  for (const [effort, answers] of levels) {
    const total = {}
    const thinking = {}
    const rows = Object.fromEntries(Object.entries(questions).map(([name, question]) => {
      const found = Object.entries(prompts(question)).map(([arm, prompt]) => [arm, answers.get(prompt) ?? []])
      const mean = (list, of) => (list.length === 0 ? undefined : Math.round(sum(list, of) / list.length))
      const row = Object.fromEntries(found.map(([arm, list]) => [arm, mean(list, r => r.out - r.thinking)]))
      // Only a question with an answer in every column counts in the last row.
      if (Object.values(row).every(Boolean)) {
        for (const [arm, list] of found) {
          total[arm] = (total[arm] ?? 0) + row[arm]
          thinking[arm] = [...(thinking[arm] ?? []), mean(list, r => r.thinking)]
        }
      }

      return [name, row]
    }))
    console.log(`\nEffort ${effort}`)
    console.table({ ...rows, all: total })
    for (const [arm, tokens] of Object.entries(total)) {
      const before = Math.round(sum(thinking[arm], n => n) / thinking[arm].length)
      console.log(`${arm}: ${(tokens / total.English).toFixed(2)} times the English, after ${before} tokens of thinking for each reply`)
    }
  }
}

/** Each request holds all that came before it. So it grows by what the last command printed, 5 tokens around it, and the call itself. */
function files(agent) {
  const [path] = find(transcripts, name => name.endsWith(`agent-${agent}.jsonl`))
  if (path === undefined) throw new Error(`No subagent ${agent} in ${transcripts}`)
  const replies = new Map()
  eachRow(path, row => add(replies, row))
  const list = [...replies.values()]
  console.table(list.slice(0, -1).map(({ asked, out, calls }, i) => ({ file: calls.map(({ command = '' }) => command).join(' + '), tokens: list[i + 1].asked - asked - out - 5 })))
  console.log('The first number holds the notices of Claude Code too. Read a small file first, and one file twice, to see that nothing slipped in.')
}
