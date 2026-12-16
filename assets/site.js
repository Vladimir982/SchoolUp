"use strict";
const app=document.getElementById('app');
const available=CATALOG.filter(x=>x.key);
let selectedGroup='',search='',filter='all',currentGrade=0,mode='screen';
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gradeMeta={
  5:{icon:'🧩', visual:'🧠', title:'Досліджуй об’єкти, інформацію та алгоритми', desc:'Пояснюємо інформатику через знайомі речі: смартфон, шкільний розклад, інтернет, презентації та ігри.'},
  6:{icon:'🚀', visual:'💻', title:'Працюй із цифровими пристроями та даними', desc:'Більше дослідів, моделей та практичних завдань: від цифрового сліду до інформаційних процесів.'}
};
const groupIcons={
  'Інформаційні процеси та системи':'🧠',
  'Комп’ютерні мережі. Інтернет':'🌐',
  'Комп’ютерні презентації':'🖼️',
  'Текстові документи':'📝',
  'Алгоритми та програми':'🧩',
  'Цифрові технології':'⚙️',
  'Електронні таблиці':'📊',
  'Комп’ютерна графіка':'🎨',
  'Програмування у Scratch':'🐱',
  'Моделювання':'🔬'
};
const lessonIcons={
  '5-06':'🌐','6-07':'▦','5-05':'📁','6-06':'📋',
  '5-04':'🛠️','6-05':'🎤','5-03':'💻','6-04':'🎬','5-01':'🔎','5-02':'💡','6-01':'👣','6-02':'🖥️','6-03':'🔄'
};
function lessonIcon(l){return lessonIcons[l.id]||groupIcons[l.group]||l.icon||'📘'}
function groupIcon(name){return groupIcons[name]||'📚'}
function data(l){try{return JSON.parse(localStorage.getItem(l.key))||null}catch(e){return null}}
function progress(l){let d=data(l);if(!d)return {started:false,percent:0};let done=l.id==='6-01'?Math.min(7,d.completed?.length||0):Object.values(d.records||{}).filter(x=>x.correct).length;let percent=l.id==='6-01'?Math.round(done/7*100):Math.round(Math.min(l.steps-1,Math.max(0,d.page||0))/(l.steps-1)*100);return{started:!!(d.page||done||Object.keys(d.fields||d.drafts||{}).length),percent}}
function btn(l,text='Відкрити урок →'){return `<a class="button primary" href="#lesson/${l.id}">${text}</a>`}
function badgeRow(){return `<div class="hero-badges"><span>🎯 Інтерактивні місії</span><span>🖥️ Великий екран</span><span>📱 Самостійний режим</span></div>`}
function home(){
  let started=available.filter(l=>progress(l).started).length;
  app.innerHTML=`<div class="container"><section class="hero"><div><div class="eyebrow">Інформатика · 5–6 класи</div><h1>Відкривай цифровий світ цікаво й наочно.</h1><p>Інтерактивні уроки, приклади з життя, візуальні підказки та ігрові місії — щоб дітям було легше зрозуміти й запам’ятати матеріал.</p>${badgeRow()}<a class="button" href="#grade/6">Обрати урок →</a></div><div class="hero-visual" aria-hidden="true"><div class="visual-window visual-poster"><div class="visual-stickers"><span>💻</span><span>🧠</span><span>📱</span></div><div class="visual-head">SchoolUp<div style="height:5px;background:#ffffff35;border-radius:6px;margin-top:7px"><div style="width:58%;height:100%;background:#8fe4d9;border-radius:6px"></div></div></div><div class="visual-body"><div class="visual-menu">МАРШРУТ<i></i><i></i><i></i><i></i></div><div class="visual-main"><b>Досліджуй та обирай</b><div class="fake">Що є прикладом цифрового сліду?</div><div class="fake-choice"><span>Коментар</span><span>Паперовий зошит</span></div><div class="mini-cards"><em>🎯 місія</em><em>📊 приклад</em><em>🧩 практика</em></div></div></div></div></div></section><div class="stats"><div class="stat"><div class="stat-icon">📚</div><div><b>48</b><small>навчальних тем</small></div></div><div class="stat"><div class="stat-icon">✨</div><div><b>${available.length}</b><small>готові уроки</small></div></div><div class="stat"><div class="stat-icon">🚀</div><div><b>${started}</b><small>розпочато на пристрої</small></div></div></div><div class="section-title"><h2>Обери свій клас</h2><span class="muted">Твій маршрут навчання</span></div><div class="grade-grid">${[5,6].map(g=>{let a=available.filter(l=>l.grade===g),m=gradeMeta[g];return `<article class="grade-card"><div class="grade-icon">${m.icon}</div><div><div class="lesson-id">${m.visual} · ${g} клас</div><h3>${g} клас</h3><p>${m.desc}</p><div class="mini-progress"><i style="width:${a.length/24*100}%"></i></div><small class="muted">${a.length} з 24 уроків доступно</small><div class="grade-pills"><span>наочність</span><span>практика</span><span>інтерактив</span></div><a class="button" href="#grade/${g}">До уроків →</a></div></article>`}).join('')}</div><div class="section-title"><h2>Готові інтерактивні уроки</h2><span class="muted">Можна починати зараз</span></div><div class="ready-grid">${available.map(l=>`<article class="lesson-card"><div class="lesson-card-top"><div class="lesson-badge">${lessonIcon(l)}</div><div><div class="lesson-id">${l.grade} клас · урок ${String(l.num).padStart(2,'0')}</div><h3>${l.title}</h3></div></div><p>${l.desc}</p><div class="pill-row"><span class="mini-pill">${groupIcon(l.group)} ${l.group}</span><span class="mini-pill">${l.steps} розділів</span></div><div class="card-progress"><i style="width:${progress(l).percent}%"></i></div><span class="status ready">${progress(l).started?'Є збережений прогрес':'Готово до старту'}</span>${btn(l,progress(l).started?'Продовжити →':'Розпочати →')}</article>`).join('')}</div><div class="info-strip"><span class="info-icon">🖼️</span><div><b>Більше наочності в кожному уроці</b>У SchoolUp ми поступово додаємо піктограми, схеми, кольорові акценти та невеликі візуальні підказки, щоб матеріал сприймався легше й цікавіше.</div></div><div class="tips-grid"><article class="tip-card"><span>📌</span><h3>Пояснення простими словами</h3><p>Менше сухих визначень — більше коротких і зрозумілих пояснень.</p></article><article class="tip-card"><span>🎮</span><h3>Завдання як місії</h3><p>Теми розкриваються через практичні виклики, досліди та логічні задачі.</p></article><article class="tip-card"><span>🌍</span><h3>Приклади з життя</h3><p>Смартфони, покупки, пошук, повідомлення, таблиці та цифрові звички.</p></article></div></div>`
}
function grade(g){
  if(currentGrade!==g){selectedGroup='';search='';filter='all';currentGrade=g}
  let all=CATALOG.filter(l=>l.grade===g),gs=[...new Set(all.map(l=>l.group))],meta=gradeMeta[g];
  app.innerHTML=`<div class="container"><section class="catalog-hero"><div class="eyebrow">Каталог / Інформатика</div><div class="catalog-hero-grid"><div><h1>${g} клас</h1><p>${meta.title}. 24 навчальні теми · ${gs.length} розділів · ${all.filter(x=>x.key).length} готових уроки.</p><div class="hero-badges compact"><span>${meta.icon} маршрут</span><span>🧪 практика</span><span>🎨 візуальні підказки</span></div></div><div class="catalog-art" aria-hidden="true"><span>${meta.visual}</span><small>${meta.icon}</small></div></div></section><div class="catalog-layout"><aside class="sidebar"><h3>Розділи курсу</h3><div id="groupnav"></div></aside><section class="catalog-panel"><h2 id="catalogtitle">Усі уроки</h2><div class="filters"><input id="search" type="search" placeholder="Пошук за темою…" aria-label="Пошук за темою" value="${escapeHTML(search)}"><select id="filter" aria-label="Доступність"><option value="all">Усі теми</option><option value="ready">Готові уроки</option><option value="started">Розпочаті</option><option value="planned">Заплановані</option></select></div><div id="topics"></div></section></div></div>`;
  document.getElementById('filter').value=filter;
  document.getElementById('search').oninput=e=>{search=e.target.value;rows()};
  document.getElementById('filter').onchange=e=>{filter=e.target.value;rows()};
  function rows(){
    document.getElementById('groupnav').innerHTML=[['','Усі розділи'],...gs.map(s=>[s,s])].map(([key,t],i)=>`<button class="${key===selectedGroup?'active':''}" data-group="${i}"><span class="group-emoji">${key?groupIcon(t):'📚'}</span><b>${t}</b><span>${key?all.filter(l=>l.group===key).length:24}</span></button>`).join('');
    document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{selectedGroup=+b.dataset.group?gs[+b.dataset.group-1]:'';rows()});
    document.getElementById('catalogtitle').textContent=selectedGroup||'Усі уроки';
    let list=all.filter(l=>(!selectedGroup||selectedGroup===l.group)&&`${l.title} ${l.group}`.toLocaleLowerCase('uk').includes(search.trim().toLocaleLowerCase('uk'))&&(filter==='all'||filter==='ready'&&l.key||filter==='planned'&&!l.key||filter==='started'&&l.key&&progress(l).started));
    document.getElementById('topics').innerHTML=list.length?gs.map(s=>{let part=list.filter(l=>l.group===s);return part.length?`<div class="group-title"><span>${groupIcon(s)}</span>${s}</div>`+part.map(l=>`<article class="topic ${l.key?'live':''}"><div class="topic-no">${String(l.num).padStart(2,'0')}</div><div class="topic-emoji">${lessonIcon(l)}</div><div><strong>${l.title}</strong><div class="desc">${l.key?`${l.steps} розділів · ${progress(l).started?'Прогрес збережено на пристрої':'Інтерактивний урок'}`:'Незабаром тут з’явиться інтерактивний урок.'}</div></div><div class="topic-end"><span class="status ${l.key?'ready':''}">${l.key?'Доступно':'Заплановано'}</span>${l.key?btn(l,progress(l).started?'Продовжити':'Відкрити'):''}</div></article>`).join(''):''}).join(''):'<div class="empty">Нічого не знайдено. Спробуй інший запит або фільтр.</div>'
  }
  rows()
}
function toast(text){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=text;t.hidden=false;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,3500)}
function lesson(id,requestedMode){
 mode=['screen','student'].includes(requestedMode)?requestedMode:(matchMedia('(max-width:760px)').matches?'student':'screen');
 let l=available.find(x=>x.id===id);if(!l){location.hash='#home';return}currentGrade=l.grade;
 app.innerHTML=`<section class="lesson-view" id="lessonView"><div class="lesson-top"><a class="lesson-back" href="#grade/${l.grade}">← <span>Усі уроки · ${l.grade} клас</span></a><span class="compact-title">${escapeHTML(l.title)}</span><div class="lesson-menu"><button id="menuToggle" aria-expanded="false" aria-controls="lessonControls" aria-label="Налаштування уроку">☰ <span>Меню</span></button><div id="lessonControls" class="controls" hidden><button id="screen">▣ Великий екран</button><button id="student">Самостійно</button><button id="full">⛶ На весь екран</button><button id="share">Посилання для учнів</button></div></div></div><iframe class="lesson-frame" id="lessonFrame" title="${escapeHTML(l.title)}" allowfullscreen></iframe></section>`;
 const f=document.getElementById('lessonFrame'),toggle=document.getElementById('menuToggle'),controls=document.getElementById('lessonControls');
 function menu(open){controls.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
 toggle.onclick=()=>menu(controls.hidden);document.getElementById('lessonView').addEventListener('keydown',e=>{if(e.key==='Escape'&&!controls.hidden){menu(false);toggle.focus()}});f.addEventListener('load',()=>{try{f.contentDocument.addEventListener('pointerdown',()=>menu(false))}catch(e){}});
 function setMode(m){mode=m;for(const name of ['screen','student']){const btn=document.getElementById(name);btn.classList.toggle('active',m===name);btn.setAttribute('aria-pressed',String(m===name))}f.contentWindow?.postMessage({schoolupMode:m},'*')}
 document.getElementById('screen').onclick=()=>{setMode('screen');menu(false)};document.getElementById('student').onclick=()=>{setMode('student');menu(false)};f.onload=()=>setMode(mode);
 if(typeof EMBEDDED!=='undefined'&&EMBEDDED[id])f.srcdoc=EMBEDDED[id];else f.src=`lessons/${id}.html?mode=${mode}`;
 document.getElementById('full').onclick=async()=>{menu(false);try{if(document.fullscreenElement)await document.exitFullscreen();else await document.getElementById('lessonView').requestFullscreen()}catch(e){toast('Повноекранний режим недоступний у цьому браузері.')}};
 document.getElementById('share').onclick=async()=>{menu(false);if(location.protocol==='file:'){toast('Опублікуй сайт на GitHub Pages, щоб поділитися уроком через інтернет.');return}const link=new URL(location.href);link.hash=`lesson/${id}/student`;try{await navigator.clipboard.writeText(link.href);toast('Посилання для учнів скопійовано!')}catch(e){window.prompt('Скопіюй посилання для учнів:',link.href)}};setMode(mode)
}
function route(){let [page,id,requestedMode]=location.hash.slice(1).split('/');let isLesson=page==='lesson'&&available.some(l=>l.id===id);document.body.classList.toggle('viewing',isLesson);document.getElementById('navHome').classList.toggle('current',!['grade','lesson'].includes(page));for(let g of [5,6])document.getElementById('nav'+g).classList.toggle('current',page==='grade'&&+id===g||isLesson&&id[0]===String(g));if(page==='grade'&&[5,6].includes(+id))grade(+id);else if(isLesson)lesson(id,requestedMode);else home();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();
