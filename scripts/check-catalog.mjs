import {readFileSync} from 'node:fs';
import {matchesProduct} from '../src/product-search.js';
import {resolveRoute} from '../src/routes.js';
import {productCategoryPath} from '../src/product-categories.js';
import {specLabels} from '../src/product-specs.js';
import assert from 'node:assert/strict';

const products=JSON.parse(readFileSync(new URL('../src/products.json',import.meta.url)));
const models=new Set(), images=new Set(), sources=new Set();
const byCategory=new Map();
for (const item of products) {
  const {id,manufacturerModel:model,category,source,image}=item;
  assert.equal(resolveRoute(productCategoryPath(category),products,[]).kind,'page',id);
  assert.equal(resolveRoute('/product/'+id+'/',products,[]).product,item,id);
  byCategory.set(category,(byCategory.get(category)||0)+1);
  if (!model) {
    assert.ok(source?.file==='files/产品手册(1).pdf',id+' needs a model');
    continue;
  }
  const key=model.trim().toUpperCase();
  assert.ok(key && !models.has(key),'Missing or duplicate model '+key);
  models.add(key);
  assert.ok(source.file && Number.isInteger(source.page) && source.page>0 && source.position,id+' needs source');
  const position=JSON.stringify([source.file,source.page,source.position]);
  assert.ok(!sources.has(position),'Reused source position '+position);
  sources.add(position);
  assert.ok(matchesProduct(item,model),id+' search');
  assert.ok(Object.keys(item.details||{}).length || Object.keys(specLabels).some(k=>k!=='manufacturerModel' && item[k]),id+' lacks specifications');
  assert.ok(!images.has(image) && image==='/media/'+id+'.webp',id+' needs a unique WebP');
  images.add(image);
  const data=readFileSync(new URL('../public'+image,import.meta.url));
  assert.equal(data.toString('ascii',8,16),'WEBPVP8X',id);
  assert.ok(data[20]&16,id+' has no alpha channel');
}
console.table(Object.fromEntries(byCategory));
console.log(models.size+' model numbers verified across '+products.length+' products.');
