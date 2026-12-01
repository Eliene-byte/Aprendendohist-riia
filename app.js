const ICONS={
 book:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></svg>',
 landmark:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-6 9 6M4 10h16M5 20V10m4 10V10m6 10V10m4 10V10M3 20h18"/></svg>',
 building:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-3 8 3v16M2 21h20M8 8h1m6 0h1M8 12h1m6 0h1M10 21v-5h4v5"/></svg>',
 compass:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/></svg>',
 people:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1zM16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6V20h-3"/></svg>',
 factory:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V9l6 3V9l6 3V5h5v16zM17 8h1M7 17h1m4 0h1m4 0h1"/></svg>',
 shield:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></svg>',
 ship:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18l-2 4H5zM12 3v14M12 5l6 4h-6M4 14l8 3 8-3"/></svg>',
 museum:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-6 9 6M4 10h16M5 20V10m4 10V10m6 10V10m4 10V10M3 20h18"/><path d="M8 6h.01M12 5h.01M16 6h.01"/></svg>',
 map:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></svg>',
 home:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7"/></svg>',
 grid:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
 bookmark:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/></svg>',
 chart:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M8 15l4-4 3 2 5-7"/></svg>',
 search:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
 layers:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></svg>',
 hint:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.6 1.7c-1.1 1.2-2.1 1.4-2.1 3.3M12 17.5h.01"/></svg>',
 check:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>',
 next:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h8l4 4V20H6z"/><path d="M14 3.5V8h4M11.5 11l.9 1.7 1.9.3-1.4 1.3.3 1.9-1.7-.9-1.7.9.3-1.9-1.4-1.3 1.9-.3z"/></svg>',
 prev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M7 4.5 5.5 6"/></svg>',
 shuffle:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" stroke-width="3"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=ICONS[el.dataset.icon]||'');
const topicMap=new Map(STUDY_BANK.map(t=>[t.id,t]));
const FORMAT_NAMES=['Pergunta direta','Pista histórica','Enunciado','Leitura de pista','Revisão','Pista aplicada'];
const STEMS=(fact,topic,variant)=>{
 const [question,clue]=fact;
 return [question,
  `Leia a pista histórica: “${clue}”. Qual alternativa corresponde a ela?`,
  `Considere a questão: “${question}” Marque a resposta correta.`,
  `A pista é “${clue}”. Qual resposta deve ser registrada?`,
  `Na revisão de ${topic.title.toLowerCase()}, responda: ${question}`,
  `Com base nesta pista — ${clue.toLowerCase()} — assinale a alternativa correta.`][variant];
};
const seededShuffle=(items,seed)=>{const out=[...items];let x=seed>>>0;for(let i=out.length-1;i>0;i--){x=(x*1664525+1013904223)>>>0;const j=x%(i+1);[out[i],out[j]]=[out[j],out[i]]}return out};
const allQuestions=[];
// Intercale as seis formas de prática para evitar repetir o mesmo conceito em sequência.
for(let variant=0;variant<6;variant++){
 STUDY_BANK.forEach(topic=>topic.facts.forEach((fact,fi)=>{
  const id=`${topic.id}-${fi+1}-${variant+1}`;
  const choices=seededShuffle(fact.slice(2,6),id.split('').reduce((a,c)=>a+c.charCodeAt(0),0));
  allQuestions.push({id,topicId:topic.id,topicTitle:topic.title,topicIcon:topic.icon,factIndex:fi,variant,level:FORMAT_NAMES[variant],question:STEMS(fact,topic,variant),clue:fact[1],answer:fact[2],choices,explanation:fact[6]});
 }));
}
const KEY='historia-em-foco-v1';
let savedState={};try{savedState=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){savedState={}}
const questionIndex=new Map(allQuestions.map(q=>[q.id,q]));
const rawAnswers=savedState.answers&&typeof savedState.answers==='object'?savedState.answers:{};
let answers=Object.fromEntries(Object.entries(rawAnswers).filter(([id,value])=>questionIndex.has(id)&&value&&typeof value.selected==='string'&&questionIndex.get(id).choices.includes(value.selected)).map(([id,value])=>[id,{selected:value.selected,correct:questionIndex.get(id).answer===value.selected}]));
let bookmarks=new Set(Array.isArray(savedState.bookmarks)?savedState.bookmarks.filter(id=>questionIndex.has(id)):[]);let currentTopic='all',savedOnly=false,currentIndex=0,selectedAnswer=null,toastTimer;
const $=s=>document.querySelector(s);
const topicNav=$('#topic-nav'),topicSelect=$('#topic-select'),searchInput=$('#search-input');
function persist(){try{localStorage.setItem(KEY,JSON.stringify({answers,bookmarks:[...bookmarks]}))}catch(e){}}
function currentList(){
 const query=searchInput.value.trim().toLocaleLowerCase('pt-BR');
 return allQuestions.filter(q=>{
  if(currentTopic!=='all'&&q.topicId!==currentTopic)return false;
  if(savedOnly&&!bookmarks.has(q.id))return false;
  if(query){const t=topicMap.get(q.topicId);const hay=[q.question,q.clue,q.answer,q.explanation,...q.choices,t.title,t.summary].join(' ').toLocaleLowerCase('pt-BR');if(!hay.includes(query))return false}
  return true;
 });
}
function addNav(){
 STUDY_BANK.forEach(topic=>{
  const button=document.createElement('button');button.className='nav-item';button.dataset.topic=topic.id;
  const topicQuestionCount=topic.facts.length*FORMAT_NAMES.length;
  button.setAttribute('aria-pressed','false');button.setAttribute('aria-label',`${topic.title}, ${topicQuestionCount} questões`);
  button.innerHTML=`<span class="nav-icon">${ICONS[topic.icon]}</span><span class="nav-name">${topic.title}</span><span class="nav-count">${topicQuestionCount}</span>`;
  button.addEventListener('click',()=>{currentTopic=topic.id;savedOnly=false;currentIndex=0;topicSelect.value=topic.id;$('#all-button').classList.remove('active');$('#saved-button').classList.remove('active');searchInput.value='';updateNav();render()});topicNav.append(button);
  const option=document.createElement('option');option.value=topic.id;option.textContent=topic.title;topicSelect.append(option);
 });
 $('#all-nav-count').textContent=allQuestions.length;
}
function updateNav(){
 document.querySelectorAll('.nav-item[data-topic]').forEach(b=>{const active=b.dataset.topic===currentTopic&&!savedOnly;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 const allActive=currentTopic==='all'&&!savedOnly;$('#all-button').classList.toggle('active',allActive);$('#all-button').setAttribute('aria-pressed',String(allActive));
 $('#saved-button').classList.toggle('active',savedOnly);$('#saved-button').setAttribute('aria-pressed',String(savedOnly));
 $('#saved-nav-count').textContent=bookmarks.size;
}
function updateStats(){
  const done=Object.keys(answers).length;const correct=Object.values(answers).filter(a=>a.correct).length;
  $('#stat-done').textContent=done;
  const heroScore=$('#hero-score');if(heroScore)heroScore.innerHTML=done?`${Math.round(correct/done*100)}<span>%</span>`:'—';

}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2100)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 const list=currentList();
 if(currentIndex>=list.length)currentIndex=Math.max(0,list.length-1);
 const current=list[currentIndex];
 const title=currentTopic==='all'?'Todos os conteúdos':topicMap.get(currentTopic)?.title||'Questões salvas';
 $('#current-topic').textContent=savedOnly?'Salvas para revisar':title;
 const iconName=current?.topicIcon||(currentTopic==='all'?'grid':topicMap.get(currentTopic)?.icon||'bookmark');
 $('#current-icon').innerHTML=ICONS[iconName]||ICONS.grid;
 $('#question-number').textContent=list.length?`Questão ${currentIndex+1} de ${list.length}`:'Sem questões';
 const progressPercent=list.length?Math.round((currentIndex+1)/list.length*100):0;
 $('#progress-fill').style.width=`${progressPercent}%`;$('.track').setAttribute('aria-valuenow',String(progressPercent));
 const root=$('#question-content');
 if(!current){root.innerHTML='<div class="empty">Nenhuma questão encontrada. Tente outro termo ou escolha outro conteúdo.</div><div class="study-actions"><button class="soft-button" id="clear-filter">Limpar busca e filtros</button></div>';$('#clear-filter')?.addEventListener('click',()=>{searchInput.value='';currentTopic='all';savedOnly=false;topicSelect.value='all';currentIndex=0;updateNav();render()});updateStats();updateNav();return}
 const existing=answers[current.id];selectedAnswer=existing?existing.selected:null;
 const isSaved=bookmarks.has(current.id);
 root.innerHTML=`<div class="q-meta"><span class="level">${escapeHtml(current.level)}</span><span>Conceito ${current.factIndex+1} de ${topicMap.get(current.topicId).facts.length} · Formato ${current.variant+1} de ${FORMAT_NAMES.length}</span></div>
  <h2 class="q-title" id="question-title" tabindex="-1">${escapeHtml(current.question)}</h2>
  <div class="options" role="group" aria-label="Alternativas de resposta">${current.choices.map((answer,i)=>{
    const isCorrect=answer===current.answer;const selected=selectedAnswer===answer;let cls=selected?' selected':'';let mark='';
    if(existing){if(isCorrect){cls+=' correct';mark='✓'}else if(selected){cls+=' wrong';mark='×'}}
    return `<button class="option${cls}" data-answer="${escapeHtml(answer)}" aria-pressed="${selected}"><span class="letter">${'ABCD'[i]}</span><span class="option-label">${escapeHtml(answer)}</span><span class="option-mark">${mark}</span></button>`
   }).join('')}</div>
  <div class="feedback ${existing?'show '+(existing.correct?'good':'bad'):''}" id="feedback" aria-live="polite" tabindex="-1">${existing?`<strong>${existing.correct?'Correto. Muito bem!':'Vamos revisar esta ideia.'}</strong>${escapeHtml(current.explanation)}`:''}</div>
  <div class="study-actions"><div class="action-left"><button class="soft-button" id="hint-button">${ICONS.hint}<span>Ver pista</span></button><button class="soft-button ${isSaved?'on':''}" id="bookmark-button" aria-pressed="${isSaved}">${ICONS.bookmark}<span>${isSaved?'Salva':'Salvar'}</span></button>${existing&&!existing.correct?'<button class="soft-button" id="retry-button">Tentar novamente</button>':''}</div><div class="action-right"><button class="main-button" id="check-button" ${existing||selectedAnswer===null?'disabled':''}>${existing?'Conferida':`Conferir ${ICONS.check}`}</button><button class="main-button" id="next-button">Próxima ${ICONS.next}</button></div></div>
  <div class="study-actions" style="margin-top:8px"><div class="action-left"><button class="soft-button" id="prev-button">${ICONS.prev}<span>Anterior</span></button><button class="soft-button" id="random-button">${ICONS.shuffle}<span>Sortear</span></button></div><span style="font-size:9px;color:#929497">Atalhos: 1–4 para marcar · Enter para conferir</span></div>`;
 root.querySelectorAll('.option').forEach(button=>button.addEventListener('click',()=>{
  if(answers[current.id]){toast('Questão já respondida. Use Próxima para continuar.');return}
  selectedAnswer=button.dataset.answer;root.querySelectorAll('.option').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',b===button?'true':'false')});$('#check-button').disabled=false;$('#feedback').className='feedback';$('#feedback').textContent='';
 }));
 $('#check-button').addEventListener('click',()=>checkAnswer(current));
 $('#next-button').addEventListener('click',()=>move(1));$('#prev-button').addEventListener('click',()=>move(-1));
 $('#random-button').addEventListener('click',()=>{const n=currentList().length;if(n<2)return;let next=currentIndex;while(next===currentIndex)next=Math.floor(Math.random()*n);currentIndex=next;render();$('#question-title')?.focus({preventScroll:true})});
 $('#hint-button').addEventListener('click',()=>{const fb=$('#feedback');fb.className='feedback hint show';fb.innerHTML=`<strong>Releia a pista.</strong>${escapeHtml(current.clue)} Procure uma alternativa que se conecte a essa informação.`});
  $('#bookmark-button').addEventListener('click',()=>{const button=$('#bookmark-button');if(bookmarks.has(current.id)){bookmarks.delete(current.id);toast('Questão removida das salvas.')}else{bookmarks.add(current.id);toast('Questão salva para revisar.')}const nowSaved=bookmarks.has(current.id);button.classList.toggle('on',nowSaved);button.setAttribute('aria-pressed',String(nowSaved));button.innerHTML=`${ICONS.bookmark}<span>${nowSaved?'Salva':'Salvar'}</span>`;persist();updateNav()});
  $('#retry-button')?.addEventListener('click',()=>{delete answers[current.id];persist();render();document.querySelector('.option')?.focus({preventScroll:true})});
  updateStats();updateNav();
}
function checkAnswer(current){
 if(selectedAnswer===null){toast('Escolha uma alternativa antes de conferir.');return}
 const correct=selectedAnswer===current.answer;answers[current.id]={selected:selectedAnswer,correct};persist();render();$('#feedback')?.focus({preventScroll:true});
}
function move(delta){const list=currentList();if(!list.length)return;currentIndex=(currentIndex+delta+list.length)%list.length;render();$('#question-title')?.focus({preventScroll:true})}
addNav();$('#all-button').addEventListener('click',()=>{currentTopic='all';savedOnly=false;currentIndex=0;topicSelect.value='all';searchInput.value='';updateNav();render()});
$('#saved-button').addEventListener('click',()=>{currentTopic='all';savedOnly=true;currentIndex=0;topicSelect.value='all';searchInput.value='';updateNav();render()});
topicSelect.addEventListener('change',()=>{currentTopic=topicSelect.value;savedOnly=false;currentIndex=0;updateNav();render()});
searchInput.addEventListener('input',()=>{currentIndex=0;render()});
document.addEventListener('keydown',e=>{
 if(e.repeat||['INPUT','SELECT','TEXTAREA','BUTTON','A'].includes(document.activeElement.tagName))return;
 const current=currentList()[currentIndex];if(!current)return;
 if(['1','2','3','4'].includes(e.key)&&!answers[current.id]){e.preventDefault();const index=Number(e.key)-1;selectedAnswer=current.choices[index];document.querySelectorAll('.option').forEach((b,i)=>{b.classList.toggle('selected',i===index);b.setAttribute('aria-pressed',i===index?'true':'false')});$('#check-button').disabled=false}
 if(e.key==='Enter'&&!answers[current.id]){e.preventDefault();checkAnswer(current)}
 if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}
});
$('#total-count').textContent=allQuestions.length;$('#all-nav-count').textContent=allQuestions.length;
$('#concept-count').textContent=STUDY_BANK.reduce((total,topic)=>total+topic.facts.length,0);$('#format-count').textContent=FORMAT_NAMES.length;
render();
