// The Web Clipper refuses a template with missing fields or unknown property types, and
// checks plain addresses before patterns, so the two pattern rules must never overlap.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const C = class {};
const ctx = {module: {exports: {}}, require: () => ({Plugin: C, PluginSettingTab: C, Modal: C, FuzzySuggestModal: C, ItemView: C, Notice: C}), URL, atob};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('main.js', 'utf8'), ctx);
const all = JSON.parse(vm.runInContext('JSON.stringify(CLIPPER_TEMPLATES.map(t => [t.id, JSON.parse(clipperTemplateJson(t, "/Clippings/"))]))', ctx));
assert.equal(new Set(all.map(([id]) => id)).size, all.length);
assert.equal(new Set(all.map(([, t]) => t.name)).size, all.length);
const types = ['text', 'multitext', 'number', 'checkbox', 'date', 'datetime'];
for (const [id, t] of all) {
  for (const k of ['name', 'behavior', 'noteContentFormat', 'noteNameFormat', 'path']) assert.ok(t[k], `${id} needs ${k}`);
  assert.ok(t.path.startsWith('Clippings/'), id);
  assert.ok(t.triggers.length, id);
  for (const p of t.properties) assert.ok(p.name && typeof p.value === 'string' && types.includes(p.type), `${id}: ${p.name}`);
}
const match = (url) => {
  const plain = all.filter(([, t]) => t.triggers.some(x => !x.startsWith('/') && url.startsWith(x)));
  if (plain.length) return plain.map(([id]) => id).join();
  return all.filter(([, t]) => t.triggers.some(x => x.startsWith('/') && new RegExp(x.slice(1, -1)).test(url))).map(([id]) => id).join();
};
for (const [url, id] of Object.entries({
  'https://stephango.com/file-over-app': 'web', 'https://www.bbc.com/news/articles/abc': 'web',
  'https://a.substack.com/p/b': 'blog', 'https://medium.com/@a/b': 'blog', 'https://openai.com/blog/x': 'blog',
  'https://github.blog/news/x': 'blog', 'https://blog.rust-lang.org/x': 'blog', 'https://dev.to/a/b': 'blog',
  'https://en.wikipedia.org/wiki/Cat': 'wikipedia', 'https://www.instagram.com/reel/a/': 'instagram',
  'https://youtu.be/a': 'youtube', 'https://arxiv.org/abs/1': 'paper', 'https://www.facebook.com/a/posts/b': 'facebook'
})) assert.equal(match(url), id, url);
console.log('clipper templates ok');
