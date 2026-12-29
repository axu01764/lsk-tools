import {specLabels} from './product-specs.js';
const compact=value=>String(value||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
export function matchesProduct(product,query) {
  const model=query.trim().split(/\s+/)[0];
  if (/^(?:dpx|px)-[a-z]+.*[.]/i.test(model) &&
      model.toLowerCase()!==product.manufacturerModel?.toLowerCase()) return false;
  const fields=['name','category',...Object.keys(specLabels)];
  const text=[...fields.map(key=>product[key]),...Object.values(product.details||{}),product.supply,product.category==='Batteries'?'battery':''].map(v=>compact(String(v??'').replace(/(\d)\.0\s*(?=ah\b)/gi,'$1'))).join(' ');
  // Keep a number and its unit together so 50 Nm cannot match 1450 rpm + 25 Nm.
  const terms=query.replace(/(\d)\.0\s*(?=ah\b)/gi,'$1').replace(/(\d)\s+(n[·.]?m|rpm|ipm|mm|ah|v|w)\b/gi,'$1$2')
    .trim().split(/\s+/).map(compact).filter(Boolean);
  return terms.every(term=>/^\d/.test(term)
    ? new RegExp('(?:^|[^0-9])'+term+'(?![0-9])').test(text)
    : text.includes(term));
}
