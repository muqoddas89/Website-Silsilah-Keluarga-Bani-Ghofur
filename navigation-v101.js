'use strict';
// Shared view anchor, independent of tree-only filters. No database changes.
let focus101='', filterOpen101=false, familyTrail102=[];
function familyBreadcrumb102(id){if(familyTrail102.at(-1)===id&&familyTrail102.every((x,i)=>map.has(x)&&(!i||kids(familyTrail102[i-1]).some(c=>c.id===x))))return familyTrail102;return ancestorIds(id).reverse()} 
const small101=()=>matchMedia('(max-width: 700px)').matches;
const valid101=id=>Boolean(id&&map.has(id));
function revealTree101(id){requestAnimationFrame(()=>{if(mode!=='tree'||!valid101(id)||$('tree-panel').hidden)return;let canvas=$('canvas'),target=Array.from($('tree').querySelectorAll('[data-member]')).find(e=>e.dataset.member===id);if(!target)return;let c=canvas.getBoundingClientRect(),t=target.getBoundingClientRect();canvas.scrollLeft+=t.left-c.left-(canvas.clientWidth-t.width)/2;canvas.scrollTop+=t.top-c.top-Math.max(12,(canvas.clientHeight-t.height)/3);});}
function ensureTreeVisible101(id){if(!valid101(id))return;let n=map.get(id);if($('branch').value&&!matchesLineage102(n,$('branch').value))$('branch').value='';if($('generation').value&&!match(n))$('generation').value='';allAncestors102(id).forEach(x=>expanded.add(x));}
function showControls101(){let isBook=mode==='book',isTree=mode==='tree';$('genealogy').dataset.view=mode;document.querySelector('.genealogy-main .tools').hidden=isBook;$('filter-toggle').hidden=!isTree||!small101();$('tree-filters').hidden=!isTree||(small101()&&!filterOpen101);$('filter-toggle').setAttribute('aria-expanded',String(filterOpen101));$('filter-toggle').textContent=filterOpen101?'☷ Tutup filter':'☷ Filter';$('results').hidden=true;}
function updateRoute101(){document.body.classList.toggle('genealogy-active',location.hash==='#silsilah');showControls101();}
function navigateFamily101(id){if(!valid101(id))return;let trail=familyBreadcrumb102(familyFocus),pos=trail.indexOf(id);familyTrail102=pos>=0?trail.slice(0,pos+1):kids(familyFocus).some(c=>c.id===id)?[...trail,id]:ancestorIds(id).reverse();focus101=selected=familyFocus=id;$('search').value=map.get(id).name;renderFamily();if(small101())window.scrollTo(0,0);}
const setModeBefore101=setMode;
setMode=function(m){let old=mode;if(old==='family'&&valid101(familyFocus))focus101=familyFocus;if(!valid101(focus101))focus101=valid101(selected)?selected:'';if(m==='family'&&valid101(focus101))familyFocus=focus101;if(m==='tree'&&valid101(focus101)){selected=focus101;ensureTreeVisible101(focus101);}setModeBefore101(m);showControls101();requestAnimationFrame(fitCanvas101);if(m==='tree'&&valid101(focus101))revealTree101(focus101);if(old!==m&&small101())window.scrollTo(0,0);};
focusMember=function(id){if(!valid101(id))return;familyTrail102=[];focus101=selected=familyFocus=id;ensureTreeVisible101(id);renderCurrent();if(mode==='tree')revealTree101(id);else if(mode==='book'){let i=bookPages.findIndex(p=>p.entries?.some(e=>e.id===id));if(i>=0){bookPage=i;drawBook();}}if(small101())window.scrollTo(0,0);};
// Reset only the tree navigation anchor when the user explicitly requests reset.
const resetBefore101=$('reset').onclick;$('reset').onclick=()=>{focus101='';familyFocus='root';$('search').value='';resetBefore101();};
$('filter-toggle').onclick=()=>{filterOpen101=!filterOpen101;showControls101();};
// A manual branch/generation filter is a tree navigation choice, not a family filter.
for(const k of ['branch','generation']){const old=$(k).onchange;$(k).onchange=()=>{if(valid101(focus101)&&!match(map.get(focus101))){focus101=selected='';familyFocus='root';$('search').value='';}old();};}
window.addEventListener('hashchange',updateRoute101);matchMedia('(max-width: 700px)').addEventListener('change',showControls101);
// Keep book-specific actions in sight, rather than underneath the full contents list.
const layout101=document.querySelector('#book-panel .book-layout'),actions101=document.querySelector('#book-panel .book-actions'),toc101=$('toc');
const tocHeading101=toc101.previousElementSibling;const tocDetails101=el('details','book-toc-101');const tocSummary101=el('summary','','Daftar Isi Buku');tocDetails101.append(tocSummary101);tocHeading101.replaceWith(tocDetails101);tocDetails101.append(toc101);tocDetails101.open=!small101();
const status101=document.querySelector('.book-export-status');const intro101=document.querySelector('#book-panel .book-layout p.muted');const bookTop101=el('div','book-top-101');layout101.before(bookTop101);bookTop101.append(actions101);if(status101)bookTop101.append(status101);if(intro101)bookTop101.append(intro101);
updateRoute101();
// Fit tree viewport and zoom controls into the visible mobile screen.
function fitCanvas101(){if(!small101()||mode!=='tree'||$('genealogy').hidden||document.fullscreenElement)return;let c=$('canvas'),z=$('tree-panel').querySelector('.zoom');let height=(window.visualViewport?.height||innerHeight)-c.getBoundingClientRect().top-window.scrollY-z.offsetHeight-23;c.style.setProperty('--fit-tree-height',Math.max(180,Math.floor(height))+'px');}
const fitObserver101=new ResizeObserver(fitCanvas101);for(const e of [document.querySelector('header'),$('admin-bar'),document.querySelector('#genealogy .subhero'),document.querySelector('#genealogy .tabs'),document.querySelector('#genealogy .tools'),$('tree-filters'),$('filter-toggle'),document.querySelector('#genealogy .preview-note')])fitObserver101.observe(e);window.addEventListener('resize',fitCanvas101);window.visualViewport?.addEventListener('resize',fitCanvas101);document.addEventListener('fullscreenchange',fitCanvas101);fitCanvas101();
