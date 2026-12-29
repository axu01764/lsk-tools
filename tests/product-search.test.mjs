import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {matchesProduct} from '../src/product-search.js';
const products=JSON.parse(readFileSync(new URL('../src/products.json',import.meta.url)));
test('torque searches accept catalogue punctuation and compact units',()=>{
  for(const query of ['550 Nm','550N·m','21V wrench']) {
    assert.deepEqual(products.filter(item=>matchesProduct(item,query)).map(item=>item.id),['brushless-wrench-21v-550nm']);
  }
});
test('search requires all words and ignores provenance paths',()=>{
  assert.ok(products.filter(item=>matchesProduct(item,'12V wrench')).length>=2);
  assert.equal(products.filter(item=>matchesProduct(item,'reference')).length,0);
  assert.equal(products.filter(item=>matchesProduct(item,'')).length,products.length);
});

test('catalogue models have unique IDs and are individually searchable',()=>{
  const models=products.filter(p=>p.manufacturerModel);
  assert.ok(models.length>=116);
  assert.equal(new Set(models.map(p=>p.manufacturerModel)).size,models.length);
  for(const p of models){
    assert.ok(matchesProduct(p,p.manufacturerModel.toLowerCase()));
    assert.ok(p.source.page && p.source.position && p.category && p.image);
  }
  assert.deepEqual(products.filter(p=>matchesProduct(p,'DPX-BID12.5 50 Nm')).map(p=>p.id),['dpx-bid12-5']);
  assert.equal(products.some(p=>matchesProduct(p,'DPX-CD12.1 50 Nm')),false);
});

test('numeric searches distinguish motor codes, watts, torque and capacity',()=>{
  const ids=query=>products.filter(p=>matchesProduct(p,query)).map(p=>p.id);
  assert.ok(ids('550').includes('brushless-wrench-21v-550nm'));
  assert.ok(ids('550').includes('dpx-cd18-1'));
  assert.deepEqual(ids('550 W'),['px-bl18-5']);
  assert.deepEqual(ids('8 Ah battery'),['dpx-iqb8-0ah']);
});
