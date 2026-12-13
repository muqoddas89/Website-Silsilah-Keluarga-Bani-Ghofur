'use strict';
// Presentation graph: a member has one identity but can occur along many biological paths.
function buildLineage102(members, links, marriages, rootId){
 const peopleById=new Map(members.filter(p=>!p.deleted_at&&p.is_descendant).map(p=>[p.id,p]));
 const down=new Map(),up=new Map(),edges=new Map(),rank=new Map(marriages.map(w=>[w.id,w.marriage_order??999]));
 const add=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v)};
 for(const r of links){if(r.relationship_type!=='biological'||!peopleById.has(r.parent_id)||!peopleById.has(r.child_id)||r.parent_id===r.child_id)continue;let k=r.parent_id+'|'+r.child_id;if(edges.has(k))continue;edges.set(k,r);add(down,r.parent_id,r.child_id);add(up,r.child_id,r.parent_id)}
 for(const [id,list] of down)list.sort((a,b)=>{let x=peopleById.get(a),y=peopleById.get(b);return (rank.get(edges.get(id+'|'+a)?.marriage_id)??999)-(rank.get(edges.get(id+'|'+b)?.marriage_id)??999)||(x.birth_order??999)-(y.birth_order??999)||String(x.legacy_id??'').localeCompare(String(y.legacy_id??''))||a.localeCompare(b)});
 const reachable=new Set(),queue=[];if(peopleById.has(rootId)){reachable.add(rootId);queue.push(rootId)}for(let i=0;i<queue.length;i++)for(const c of down.get(queue[i])||[])if(!reachable.has(c)){reachable.add(c);queue.push(c)}
 // Topological propagation of every distinct depth for each G2 branch, not every path.
 const incoming=new Map(queue.map(id=>[id,(up.get(id)||[]).filter(p=>reachable.has(p)).length])), byBranch=new Map(),ready=queue.filter(id=>incoming.get(id)===0), processed=new Set();
 byBranch.set(rootId,new Map([['',new Set([1])]]));
 for(let i=0;i<ready.length;i++){let id=ready[i];processed.add(id);for(const c of down.get(id)||[]){if(!reachable.has(c))continue;let dest=byBranch.get(c)||new Map();for(const [b,depths] of byBranch.get(id)||[]){let branch=id===rootId?c:b;if(!dest.has(branch))dest.set(branch,new Set());for(const g of depths)dest.get(branch).add(g+1)}byBranch.set(c,dest);incoming.set(c,incoming.get(c)-1);if(incoming.get(c)===0)ready.push(c)}}
 const generations=id=>[...new Set([...(byBranch.get(id)?.values()||[])].flatMap(s=>[...s]))].sort((a,b)=>a-b);
 const depths=(id,branch='')=>branch&&id!==rootId?[...(byBranch.get(id)?.get(branch)||[])]:generations(id);
 function ancestors(id){let found=new Set([id]),q=[id];for(let i=0;i<q.length;i++)for(const p of up.get(q[i])||[])if(reachable.has(p)&&!found.has(p)){found.add(p);q.push(p)}return [...found]}
 return {down,up,edges,reachable,generations,depths,ancestors,cyclic:queue.some(id=>!processed.has(id))};
}
if(typeof module!=='undefined')module.exports=buildLineage102;
