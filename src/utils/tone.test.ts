import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pinyinGap, pinyinSyllables } from './tone'

const written = (p: string) => pinyinSyllables(p).map((s, i, all) => s.text + pinyinGap(all[i + 1])).join('')

test('erhua joins the syllable before it; other syllables stay apart', () => {
  assert.equal(written('hǎo wán r'), 'hǎo wánr')
  assert.equal(written('nǎ r'), 'nǎr')
  assert.equal(written('yín háng'), 'yín háng')
  // still two syllables underneath, so they line up with 哪 and 儿
  assert.equal(pinyinSyllables('nǎ r').length, 2)
})
