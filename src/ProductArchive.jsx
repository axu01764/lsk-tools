import React,{useEffect,useState} from 'react';
import {highlights,productLabel,supplyLabel,packages} from './product-specs.js';
import catalogue from './products.json';
import {readProductPage,productArchiveHref,paginateProducts} from './product-pagination.js';
import {matchesProduct} from './product-search.js';

import ProductCategoryMenu from './ProductCategoryMenu.jsx';
import {productCategorySlug} from './product-categories.js';
const slug=productCategorySlug;

export default function ProductArchive({category='',products=catalogue}){
  const base=location.pathname.replace(/page\/[1-9]\d*\/$/,'');
  const [query,setQuery]=useState(()=>new URLSearchParams(location.search).get('q')||'');
  const [page,setPage]=useState(()=>readProductPage(location.pathname,location.search));
  const categories=[...new Set(products.map(item=>item.category))];
  const [supply,setSupply]=useState(()=>new URLSearchParams(location.search).get('type')||'');
  const options=[...new Set(products.filter(p=>!category||p.category===category).map(p=>p.supply))].filter(Boolean);
  if(options.includes("cordless")) options.push(...Object.keys(packages));
  const selected=options.includes(supply)?supply:'';
  const requestedPack=packages[selected];
  const productHref=item=>'/product/'+item.id+'/'+(requestedPack?'?kit='+selected:'');
  const href=number=>productArchiveHref(base,number,query,selected);
  const results=products.filter(item=>(!category||item.category===category)&&(!selected||item.supply===(requestedPack?'cordless':selected))&&matchesProduct(item,query));
  const pagination=paginateProducts(results,page);
  const updateQuery=value=>{setQuery(value);setPage(1);};
  useEffect(()=>{history.replaceState(history.state,'',productArchiveHref(base,pagination.current,query,selected));},[base,pagination.current,query,selected]);
  useEffect(()=>{const restore=()=>{setSupply(new URLSearchParams(location.search).get("type")||"");setQuery(new URLSearchParams(location.search).get('q')||'');setPage(readProductPage(location.pathname,location.search));};window.addEventListener('popstate',restore);return()=>window.removeEventListener('popstate',restore);},[]);
  const grouped=!category&&!query.trim()&&!selected;
  return <div className="product-page-layout product-archive"><div className="product-mobile-tools"><ProductCategoryMenu products={products} category={category}/><label>Search products<input type="search" placeholder="Model, name or specification" value={query} onChange={event=>updateQuery(event.target.value)}/></label></div><aside className="product-page-sidebar">
    <label>Search products<input type="search" placeholder="Model, name or specification" value={query} onChange={event=>updateQuery(event.target.value)}/></label>
    <h2>Product Category</h2><ul><li><a href="/product/" aria-current={!category?'page':undefined}>All products<span>{products.length}</span></a></li>{categories.map(name=><li key={name}><a href={'/product/'+slug(name)+'/'} aria-current={category===name?'page':undefined}>{name}<span>{products.filter(item=>item.category===name).length}</span></a></li>)}</ul>
    <h2>Featured Products</h2><div className="product-side-related">{products.slice(0,2).map(item=><a key={item.id} href={'/product/'+item.id+'/'}><img src={item.image} alt="" loading="lazy"/><span>{productLabel(item)}</span></a>)}</div>
    <div className="product-side-contact"><h3>Contact Us</h3><p>Discuss your model, quantity and destination with Locanex Power Tools.</p><a href="/contact/">Prepare an enquiry →</a></div>
  </aside><div className="product-page-content"><em>Product Classification</em><h2 className="archive-heading">{category||'Our product range'}</h2>
    {options.length>1 && <label className="supply-filter">Power and package
      <select value={selected} onChange={e=>{setSupply(e.target.value);setPage(1)}}>
        <option value="">All types</option>
        {options.map(k=><option value={k} key={k}>{supplyLabel[k]}</option>)}
      </select>
    </label>}
    {requestedPack && <p className="kit-caption">Showing cordless tools for a {selected==='tool-only'?'tool-only':'battery kit'} quote. Package availability is confirmed on request.</p>}
    {grouped ? <div className="category-tiles">{categories.map(name=>{
      const items=products.filter(item=>item.category===name),href='/product/'+slug(name)+'/';
      return <a className="category-tile" key={name} href={href}>
        <img src={items[0].image} alt={items[0].imageAlt} loading="lazy"/>
        <div><small>{items.length} {items.length===1?'model':'models'}</small><h3>{name}</h3></div>
        <b aria-hidden="true">→</b>
      </a>;
    })}</div> : <><p role="status">{results.length} {results.length===1?'product':'products'}{query.trim()?' matching “'+query.trim()+'”':''}</p><div className="catalog-grid">{pagination.items.map(item=><a key={item.id} href={productHref(item)}><img src={item.image} alt={item.imageAlt||item.name} loading="lazy"/>{item.manufacturerModel && <strong className="catalog-model">{item.manufacturerModel}</strong>}<h3>{item.name}</h3><small className="catalog-supply">{requestedPack || supplyLabel[item.supply]}</small><p>{highlights(item)}</p><span>View product →</span></a>)}</div>{pagination.pages>1&&<nav className="product-pagination" aria-label="Product pages">{pagination.current>1&&<a aria-label="Previous page" href={href(pagination.current-1)}>‹</a>}{Array.from({length:pagination.pages},(_,i)=>i+1).map(number=><a key={number} aria-label={'Page '+number} aria-current={pagination.current===number?'page':undefined} href={href(number)}>{number}</a>)}{pagination.current<pagination.pages&&<a aria-label="Next page" href={href(pagination.current+1)}>›</a>}</nav>}{!results.length&&<div className="archive-empty"><h3>No matching products</h3><p>Try a product name, voltage or torque.</p>{query&&<button onClick={()=>updateQuery('')}>Clear search</button>}</div>}</>}
  </div></div>;
}
