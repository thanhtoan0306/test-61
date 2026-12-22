import { constants, copyFileSync, existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const index = join(root, 'index.html')
const versionFile = join(root, 'VERSION')
const current = Number(readFileSync(versionFile, 'utf8').trim())
if (!Number.isSafeInteger(current) || current < 1) throw Error('VERSION không hợp lệ.')
const next = current + 1
const expected = 'TEST-61-V' + next + '.html'
const source = resolve(process.argv[2] || '')
if (process.argv.length !== 3 || basename(source) !== expected) {
  throw Error('Cần một tệp đầu vào có tên ' + expected)
}
const archive = join(root, 'TEST-61-V' + current + '.html')
if (existsSync(archive)) throw Error('Bản lưu đã tồn tại. Dừng để giữ nguyên ' + basename(archive))
const tmp = mkdtempSync(join(root, '.release-'))
try {
  const incoming = join(tmp, 'next.html')
  const metadata = join(tmp, 'VERSION')
  copyFileSync(source, incoming)
  const payload = readFileSync(incoming)
  const html = payload.toString('utf8')
  if (!/<html(?:\s|>)/i.test(html) || !/<\/html>\s*$/i.test(html)) throw Error('Tệp HTML chưa hoàn chỉnh.')
  if (payload.equals(readFileSync(index))) throw Error('Bản mới trùng với index.html.')
  writeFileSync(metadata, String(next) + '\n')
  copyFileSync(index, archive, constants.COPYFILE_EXCL)
  let replaced = false
  try {
    renameSync(incoming, index)
    replaced = true
    renameSync(metadata, versionFile)
  } catch (error) {
    if (replaced) renameSync(archive, index)
    else rmSync(archive)
    throw error
  }
  console.log('Đã lưu ' + basename(archive) + ' và đặt V' + next + ' làm index.html.')
} finally {
  rmSync(tmp, {recursive:true, force:true})
}
