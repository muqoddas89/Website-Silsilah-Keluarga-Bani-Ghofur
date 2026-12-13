'use strict';
// The browser only mirrors scope; Supabase policies/RPC enforce all writes.
let adminSession222=null, credits222='';
const alias222=id=>id+'@bani-ghofur.example';
const rpc222=(name,args)=>request('/rest/v1/rpc/'+name,{method:'POST',body:JSON.stringify(args)});
let scope222=new Set(), scopeSession222=null;
function canEdit222(id){if(adminRole==='super_admin')return true;if(adminRole!=='admin'||!adminSession222)return false;if(scopeSession222!==adminSession222){scopeSession222=adminSession222;scope222=new Set(adminSession222.editable_ids||[])}return scope222.has(id)}
function canMarriage222(w){return adminRole==='super_admin'||(canEdit222(w.partner_1_id)&&canEdit222(w.partner_2_id))}
function canArchive222(p){return p.legacy_id!=='G1-01'&&canEdit222(p.id)&&(adminRole==='super_admin'||(p.generation!==2&&p.id!==adminSession222?.member_id))}
const loadOld222=load;
load=async function(){if(accessToken&&adminRole){const token=accessToken;let session=await rpc222('bani_admin_session_v222',{});if(token!==accessToken)return;if(!session||session.role!==adminRole){adminSession222=null;throw Error('Penugasan admin telah berubah. Keluar lalu masuk ulang.')}adminSession222=session;}return loadOld222()};
// Render editable plain text safely, grouping recognized role headings only.
function renderCredits103(value){
 const host=$('genealogy-credits-text'); host.replaceChildren();
 const roles=/^(?:penasehat|penasihat|tim penyusun|penyusun|pelindung|pembina|penanggung jawab|ketua|sekretaris|bendahara|koordinator|editor|kontributor|tim dokumentasi|tim pengembang|pengembang website|desain dan pengembangan)(?:\s*:)?$/i;
 let group=null, list=null;
 for(const raw of String(value||'').split(/\r?\n/)){
  const line=raw.trim(); if(!line)continue;
  if(roles.test(line)){
   group=el('div','credits-group'); group.append(el('h4','credits-role',line.replace(/:$/,''))); host.append(group);list=null;
  }else{
   if(!group){group=el('div','credits-group');host.append(group);}
   if(!list){list=el('ul','credits-names');group.append(list);}
   list.append(el('li','',line));
  }
 }
}
async function loadCredits222(){let data=await request('/rest/v1/bani_credits_v222?select=content&id=eq.true');credits222=data[0]?.content||'';renderCredits103(credits222);$('genealogy-credits').hidden=!credits222.trim()}
const loadContentOld222=loadContent;
loadContent=async function(){await Promise.all([loadContentOld222(),loadCredits222()])};
if(validKey(cfg.key))loadCredits222().catch(e=>console.warn('Penyusun silsilah:',e.message));
function addCreditsEditor222(d){if(adminRole!=='super_admin')return;let box=el('section','spouse-group'),txt=field(box,'Penyusun silsilah (nama, peran, atau keterangan)',credits222,'textarea');txt.maxLength=12000;box.prepend(el('h3','','Penyusun Silsilah'));box.append(el('p','muted','Informasi ini tampil untuk umum pada halaman Kontak. Kosongkan untuk menyembunyikannya.'));saveButton(box,()=>patch('bani_credits_v222','id','true',{content:txt.value.trim()}),()=>dashboard('contact'));d.append(box)}
async function showAdminManager222(){if(adminRole!=='super_admin')return;let d=el('div','admin-form'),msg=el('p','admin-message muted'),pick=suggest(d,'Cari calon admin (keturunan atau pasangan)',()=>people.filter(p=>!p.deleted_at&&p.life_status!=='Wafat'&&(p.is_descendant?p.generation>=2:weddings.some(w=>{let other=w.partner_1_id===p.id?w.partner_2_id:w.partner_2_id===p.id?w.partner_1_id:null;let q=other&&person(other);return q&&q.is_descendant&&q.generation>=2&&!q.deleted_at}))), '',true),area=el('section','spouse-group'),list=el('div','admin-member-list');let chosen='',seq=0;d.prepend(btn('‹ Daftar anggota',()=>dashboard('members'),'text-button'));d.append(btn('Tentukan cabang',async()=>{let id=pick();if(!id){msg.textContent='Pilih nama dari sugesti.';return;}let thisSeq=++seq;chosen=id;area.replaceChildren();msg.textContent='Memeriksa jalur keturunan…';try{let branches=await rpc222('bani_admin_branches_v222',{p_member:id});if(thisSeq!==seq)return;if(!branches.length)throw Error('Tidak ada jalur Generasi 2 yang sah.');area.append(el('h3','',nameOf(id)));let branch=choice(area,'Cabang Generasi 2 yang ditugaskan',branches.map(b=>[b.id,b.full_name]),branches.length===1?branches[0].id:'');area.append(el('p','muted','Akun dibuat otomatis dengan password standar Admin yang telah ditetapkan di server.'));let activate=btn('Aktifkan Admin',async()=>{if(pick()!==chosen||chosen!==id){msg.textContent='Pilihan berubah. Tentukan cabang kembali.';return;}if(!branch.value){msg.textContent='Pilih cabang yang akan ditugaskan.';return;}activate.disabled=true;try{await request('/functions/v1/bani-activate-admin',{method:'POST',body:JSON.stringify({p_member:id,p_branch:branch.value})});msg.textContent='Penugasan admin berhasil.';await renderList()}catch(e){msg.textContent=e.message}finally{activate.disabled=false}},'green btn');area.append(activate);msg.textContent='';}catch(e){msg.textContent=e.message}},'gold btn'),area,msg,el('h3','','Daftar admin'),list);
 async function renderList(){let rows=await rpc222('bani_admin_list_v222',{});list.replaceChildren();if(!rows.length)list.append(el('p','muted','Belum ada admin.'));for(let a of rows){let item=el('section','spouse-group');item.append(el('strong','',a.full_name),el('p','muted',(a.branch_name||'Belum ditugaskan')+' · '+(a.is_active&&a.member_id?'Aktif':'Tidak memiliki akses edit cabang')));if(a.is_active)item.append(btn('Cabut akses',async()=>{if(!confirm('Cabut akses admin '+a.full_name+'?'))return;try{await rpc222('bani_admin_revoke_v222',{p_user:a.user_id});await renderList();msg.textContent='Akses dicabut.'}catch(e){msg.textContent=e.message}},'danger-action'));list.append(item)}}
 $('dialog').classList.add('admin-wide');showDialog('Kelola Admin',d);try{await renderList()}catch(e){msg.textContent=e.message}}
