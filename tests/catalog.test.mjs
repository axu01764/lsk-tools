import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {productArchiveHref} from '../src/product-pagination.js';
import {supplyLabel, highlights} from '../src/product-specs.js';
import {matchesProduct} from '../src/product-search.js';
const products=JSON.parse(readFileSync(new URL('../src/products.json',import.meta.url)));

test('catalogue covers each scanned product row exactly once',()=>{
  const items=products.filter(x=>x.source.file==='Professional Power Tools Catalog.pdf');
  for(let page=2;page<=40;page++){
    const positions=items.filter(p=>p.source.page===page).map(p=>p.source.position);
    const expected=page===21?2:page===40?1:[33,34].includes(page)?4:3;
    assert.equal(positions.length,expected,'PDF page '+page);
    assert.equal(new Set(positions).size,expected);
  }
});
test('each product has a power or package label, summary and searchable model',()=>{
  for(const x of products){
    assert.ok(supplyLabel[x.supply],x.id);
    assert.ok(highlights(x),x.id);
    if(x.manufacturerModel)assert.ok(matchesProduct(x,x.manufacturerModel),x.id);
    if(x.category==='Batteries')assert.equal(x.supply,'pack');
    if(x.category==='Chargers')assert.equal(x.supply,'charger');
    if(x.id.startsWith('dpx-ac'))assert.equal(x.supply,'corded');
  }
});
test('kit filters survive paging and model search excludes similar suffixes',()=>{
  assert.equal(productArchiveHref('/product/',2,'drill','tool-only'),'/product/page/2/?type=tool-only&q=drill');
  for(const model of ['DPX-BID18.1','DPX-IQC3.0A','DPX-IQC3.0A*2','PX-BL18.4']){
    assert.deepEqual(products.filter(p=>matchesProduct(p,model)).map(p=>p.manufacturerModel),[model]);
  }
});
