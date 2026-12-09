import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {render} from './render.mjs';
const data=JSON.parse(readFileSync(new URL('../data/profile.json',import.meta.url),'utf8'));
assert.equal(data.days.length,28);assert.equal(new Set(data.days.map(d=>d.date)).size,28);
for(const day of data.days) assert(Number.isInteger(day.count)&&day.count>=0);
for(const p of Object.values(data.projects)) assert(Number.isInteger(p.stars)&&p.stars>=0);
const readme=readFileSync(new URL('../README.md',import.meta.url),'utf8');
const assets=render(data);assert.equal(Object.keys(assets).length,12);
for(const [name,svg] of Object.entries(assets)){
  assert.equal(readFileSync(new URL('../assets/'+name,import.meta.url),'utf8'),svg,`Stale SVG: ${name}`);
  assert(readme.includes('./assets/'+name),`Unused SVG: ${name}`);
  assert(!/<script\b|<foreignObject\b|\bon\w+\s*=|https?:\/\/(?!www\.w3\.org\/2000\/svg)/i.test(svg),`Unsafe SVG: ${name}`);
  assert(svg.length<20000);
}
console.log('Validated 12 deterministic SVG assets and README references.');
