/* 영어 나무: 화면은 모두 data/*.js 의 데이터로 만들어요. 주제를 추가해도 이 파일은 고치지 않아요. */
(function(){
  'use strict';
  var root=document.documentElement,view=document.getElementById('view'),bar=document.getElementById('bar'),ART=window.ETArt,esc=ART.esc;
  /* ---------- 저장(모든 접근 try/catch) ---------- */
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function getJ(k,d){try{var v=JSON.parse(get(k));return v==null?d:v}catch(e){return d}}
  function setJ(k,v){set(k,JSON.stringify(v))}
  /* ---------- 글자 크기·또렷하게 ---------- */
  function size(n){root.setAttribute('data-size',n);set('et_size',n);
    document.querySelectorAll('.sz button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n==n)})}
  document.querySelectorAll('.sz button').forEach(function(b){b.onclick=function(){size(b.dataset.n)}});
  size(get('et_size')||'0');
  var hc=document.getElementById('hc');
  function contrast(v){if(v=='1')root.setAttribute('data-contrast','1');else root.removeAttribute('data-contrast');set('et_hc',v);hc.setAttribute('aria-pressed',v=='1')}
  hc.onclick=function(){contrast(get('et_hc')=='1'?'0':'1')};contrast(get('et_hc')||'0');

  var TOPICS=function(){return ET.topics};
  var LV={A:'입 떼기',B:'문장 늘리기',C:'말하기'},LVN={A:'입 떼기: 3~5단어. 그림을 먼저 봐요.',B:'문장 늘리기: 6~9단어로 길게 말해요.',C:'말하기: 두 문장을 이어서 말해요.'};
  var S=ET.site||{};
  var hasReviews=function(){return S.reviews&&S.reviews.length};
  var hasTeacher=function(){return !!(S.teacher&&(S.teacher.name||(S.teacher.text&&S.teacher.text.length)))};
  var hasClass=function(){var c=S.classes||{};return !!(c.text||c.applyUrl||c.bookUrl)};
  function topic(id){return TOPICS().filter(function(t){return t.id===id})[0]}

  /* ---------- 아래 메뉴 ---------- */
  var IC={
    course:'<path d="M12 21V11M12 13c-4 0-6-3-6-6 4 0 6 2 6 6zM12 10c0-4 2-6 6-6 0 4-2 6-6 6z"/>',
    unstuck:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8M12 17v.01"/>',
    madang:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    test:'<path d="M5 20V11M12 20V5M19 20v-6"/>',
    class:'<path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3"/>'};
  function buildBar(){
    var items=[['course','코스'],['unstuck','막힘 풀기'],['madang','오늘의 마당'],['test','레벨테스트']];
    if(hasClass())items.push(['class','수업·교재']);
    bar.innerHTML=items.map(function(i){return '<a href="#'+i[0]+'" data-k="'+i[0]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[i[0]]+'</svg>'+i[1]+'</a>'}).join('');
  }
  function mark(k){bar.querySelectorAll('a').forEach(function(a){if(a.dataset.k===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}

  /* ---------- 문장첩·출석·챌린지 기록 ---------- */
  function notes(){return getJ('et_notes',[])}
  function saveNote(en,ko,from){var n=notes();if(n.some(function(x){return x.en===en}))return false;n.push({en:en,ko:ko||'',from:from||'',t:Date.now()});setJ('et_notes',n);return true}
  function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function toast(msg){
    var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}
    t.textContent=msg;t.className='on';clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=''},2200);
  }
  /* 문장 카드(문장첩 담기 + 파일이 있을 때만 보이는 듣기 버튼) */
  function probe(url,cb){try{fetch(url,{method:'HEAD'}).then(function(r){if(r.ok&&/audio|mpeg|octet/i.test(r.headers.get('content-type')||''))cb()}).catch(function(){})}catch(e){}}
  function sentCard(en,ko,from,extraArt,audio){
    var d=document.createElement('div');d.className='sent';
    d.innerHTML='<div class="sen"><div class="en">'+esc(en)+'</div>'+(ko?'<div class="ko">'+esc(ko)+'</div>':'')+'</div>'+(extraArt?'<div class="mini">'+extraArt+'</div>':'')
      +'<div class="acts"><button class="mbtn" data-save>문장첩에 담기</button><button class="mbtn" data-play hidden>듣기</button></div>';
    var sv=d.querySelector('[data-save]');
    if(notes().some(function(x){return x.en===en})){sv.textContent='담았어요';sv.disabled=true}
    sv.onclick=function(){if(saveNote(en,ko,from)){sv.textContent='담았어요';sv.disabled=true;toast('문장첩에 담았어요.')}};
    if(audio){var pb=d.querySelector('[data-play]');probe(audio,function(){pb.hidden=false;pb.onclick=function(){try{new Audio(audio).play()}catch(e){}}})}
    return d;
  }

  /* ---------- 놀이 ---------- */
  function shuffle(a){var r=a.map(function(x,i){return i}),n=0;do{for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=r[i];r[i]=r[j];r[j]=t}n++}while(a.length>1&&n<20&&r.every(function(v,i){return v===i}));return r}
  var OK='통했어요!',RETRY='괜찮아요. 다시 한 번 눌러 봐요.';
  function gameOrder(g,no,done){
    var d=document.createElement('div');d.className='game';
    d.innerHTML='<p class="gq"><span class="gn">'+no+'</span>순서대로 눌러서 영어로 말해 봐요.<br><b>'+esc(g.ko)+'</b></p><div class="ans" aria-label="내가 고른 순서"></div><div class="bank"></div><p class="fb" aria-live="polite"></p>';
    var ans=d.querySelector('.ans'),bank=d.querySelector('.bank'),fb=d.querySelector('.fb'),order=shuffle(g.words),placed=[],locked=false;
    function draw(){
      ans.innerHTML='';bank.innerHTML='';
      placed.forEach(function(i,k){var b=document.createElement('button');b.className='chip on';b.textContent=g.words[i];b.disabled=locked;b.onclick=function(){fb.textContent='';fb.className='fb';placed.splice(k,1);draw()};ans.appendChild(b)});
      if(!placed.length&&!locked){var h=document.createElement('span');h.className='hint';h.textContent='여기에 단어가 쌓여요';ans.appendChild(h)}
      order.forEach(function(i){if(placed.indexOf(i)>=0)return;var b=document.createElement('button');b.className='chip';b.textContent=g.words[i];b.disabled=locked;
        b.onclick=function(){fb.textContent='';fb.className='fb';placed.push(i);draw();if(placed.length===g.words.length)check()};bank.appendChild(b)});
    }
    function check(){
      var ok=placed.every(function(i,k){return g.words[i]===g.words[k]});
      if(ok){locked=true;fb.textContent=OK;fb.className='fb ok';draw();done()}
      else{fb.textContent=RETRY;fb.className='fb try';placed=[];draw()}
    }
    draw();return d;
  }
  function gamePick(g,no,done){
    var d=document.createElement('div');d.className='game';
    d.innerHTML='<p class="gq"><span class="gn">'+no+'</span>'+esc(g.q)+'</p><div class="opts"></div><p class="fb" aria-live="polite"></p>';
    var o=d.querySelector('.opts'),fb=d.querySelector('.fb');
    g.opts.forEach(function(t,i){
      var b=document.createElement('button');b.className='opt';b.textContent=t;
      b.onclick=function(){
        if(i===g.a){fb.textContent=OK;fb.className='fb ok';b.classList.add('right');o.querySelectorAll('button').forEach(function(x){x.disabled=true});done()}
        else{fb.textContent=RETRY;fb.className='fb try';b.classList.add('dim');b.disabled=true}
      };o.appendChild(b);
    });
    return d;
  }
  function games(list){
    var w=document.createElement('div'),n=0,pr=document.createElement('p');pr.className='prog';pr.setAttribute('aria-live','polite');
    function upd(){pr.textContent=n>=list.length?'놀이 끝! 잘하셨어요.':'놀이 '+n+'/'+list.length}
    upd();w.appendChild(pr);
    list.forEach(function(g,i){w.appendChild((g.t==='order'?gameOrder:gamePick)(g,i+1,function(){n++;upd()}))});
    return w;
  }

  /* ---------- 화면: 첫 화면 ---------- */
  var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var MIC={
    zodiac:'<svg viewBox="0 0 160 200" aria-hidden="true"><circle cx="80" cy="100" r="52" fill="#fff" stroke="#173b2a" stroke-width="3"/><path d="M80 52l6 16 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1z" fill="#e9893f" stroke="#173b2a" stroke-width="2" stroke-linejoin="round" transform="translate(0 12)"/></svg>',
    name:'<svg viewBox="0 0 160 200" aria-hidden="true"><rect x="22" y="60" width="116" height="70" rx="20" fill="#fff" stroke="#173b2a" stroke-width="3"/><path d="M50 130l-8 22 26-22" fill="#fff" stroke="#173b2a" stroke-width="3" stroke-linejoin="round"/><text x="80" y="104" text-anchor="middle" font-size="26" font-weight="800" fill="#173b2a" font-family="Pretendard Variable,Pretendard,sans-serif">Amy</text></svg>',
    menu:'<svg viewBox="0 0 160 200" aria-hidden="true"><circle cx="80" cy="104" r="54" fill="#f6b877" stroke="#173b2a" stroke-width="3"/><path d="M80 104V50M80 104l47 27M80 104L33 131" stroke="#173b2a" stroke-width="3"/><circle cx="80" cy="104" r="10" fill="#fff" stroke="#173b2a" stroke-width="3"/><path d="M72 40l8 14 8-14z" fill="#e9893f" stroke="#173b2a" stroke-width="3" stroke-linejoin="round"/></svg>'};
  var MADANG=[['zodiac','띠 운세','오늘의 한 줄(재미로)','#fdf1de'],['name','내 영어 이름','이름 지어 보기','#e3efe7'],['menu','메뉴 룰렛','오늘 뭐 먹지','#fdf1de']];
  function topicCard(t){return '<a class="pc" href="#t/'+esc(t.id)+'"><div class="pic" style="background:'+t.bg+'">'+ART.card(t.icon)+'</div><div class="cap"><b>'+esc(t.id)+'</b><span>'+esc(t.sub)+'</span></div></a>'}
  function stampBox(){
    var st=getJ('et_stamps',[]),td=today(),d=new Date(),y=d.getFullYear(),m=d.getMonth(),last=new Date(y,m+1,0).getDate(),first=new Date(y,m,1).getDay();
    var pre=y+'-'+('0'+(m+1)).slice(-2)+'-',cnt=st.filter(function(x){return x.indexOf(pre)===0}).length,got=st.indexOf(td)>=0,cells='';
    for(var i=0;i<first;i++)cells+='<i></i>';
    for(var k=1;k<=last;k++){var key=pre+('0'+k).slice(-2),on=st.indexOf(key)>=0;cells+='<i class="'+(on?'on':'')+(k===d.getDate()?' now':'')+'" aria-label="'+k+'일'+(on?' 도장':'')+'"><span>'+k+'</span></i>'}
    return '<div class="stamp"><div class="sh"><b>출석 도장</b><span>이번 달 '+cnt+'일 오셨어요</span></div><div class="cal">'+cells+'</div><button class="btn" id="stampbtn"'+(got?' disabled':'')+'>'+(got?'오늘 도장을 찍었어요':'오늘 도장 찍기')+'</button><p class="mute">쉬는 날이 있어도 괜찮아요. 오고 싶을 때 오세요.</p></div>';
  }
  function home(){
    var h=document.getElementById('tpl-hero').innerHTML;
    var rows=TOPICS().length?'<h3 class="rowh">많은 분이 막히는 곳</h3><p class="rowp">그림을 보고 하나 골라 보세요.</p><div class="row">'+TOPICS().map(topicCard).join('')+'</div>':'';
    var mad='<h3 class="rowh">오늘의 마당</h3><p class="rowp">하루 한 번, 가볍게 놀러 오세요.</p><div class="row">'+MADANG.map(function(m){return '<a class="pc" href="#madang/'+m[0]+'"><div class="pic" style="background:'+m[3]+'">'+MIC[m[0]]+'</div><div class="cap"><b>'+m[1]+'</b><span>'+m[2]+'</span></div></a>'}).join('')+'</div>';
    var links='<div class="links"><a href="#notebook">내 문장첩</a>'+(hasReviews()?'<a href="#review">후기</a>':'')+(hasTeacher()?'<a href="#teacher">선생님 소개</a>':'')+'</div>';
    view.innerHTML='<section>'+h+'<div class="doors"><a class="door main" href="#challenge"><div class="t"><b>처음부터 시작</b><span>처음이어도 괜찮아요. 7일 첫 문장 챌린지</span></div>'+ARROW+'</a><a class="door" href="#test"><div class="t"><b>나는 어디서 막혔나?</b><span>오래 배웠는데 막혔다면. 3분이면 돼요</span></div>'+ARROW+'</a></div>'+rows+mad+stampBox()+links+'</section>';
    var b=document.getElementById('stampbtn');
    if(b)b.onclick=function(){var st=getJ('et_stamps',[]);if(st.indexOf(today())<0){st.push(today());setJ('et_stamps',st)}home();toast('도장 찍었어요. 어서 오세요!')};
  }

  /* ---------- 코스 / 막힘 풀기 ---------- */
  function course(){
    var h='<h2>코스</h2><p class="lead">한 주제를 세 층으로 만나요. 편한 층에서 시작하세요.</p>'
      +'<div class="doors"><a class="door" href="#challenge"><div class="t"><b>7일 첫 문장 챌린지</b><span>하루 한 문장, 쉬어도 괜찮아요</span></div>'+ARROW+'</a><a class="door" href="#notebook"><div class="t"><b>내 문장첩</b><span>마음에 든 문장을 모아 둬요</span></div>'+ARROW+'</a></div>';
    ['A','B','C'].forEach(function(L){
      var ts=TOPICS().filter(function(t){return t.levels[L]});
      if(!ts.length)return;
      h+='<h3 class="rowh">'+L+' '+LV[L]+'</h3><p class="rowp">'+esc(LVN[L].split(': ')[1])+'</p><div class="lk">'+ts.map(function(t){return '<a href="#t/'+esc(t.id)+'/'+L+'"><b>'+esc(t.id)+'</b><span>'+esc(t.sub)+'</span></a>'}).join('')+'</div>';
    });
    view.innerHTML='<section>'+h+'</section>';
  }
  function unstuck(){
    view.innerHTML='<section><h2>막힘 풀기</h2><p class="lead">이런 적 있나요? 해당되는 곳을 눌러 보세요.</p><div class="stk">'
      +TOPICS().map(function(t){return '<a href="#t/'+esc(t.id)+'"><b>'+esc(t.id)+'</b><span>'+esc(t.stuck)+'</span></a>'}).join('')+'</div></section>';
  }

  /* ---------- 주제 화면 ---------- */
  function topicView(id,L){
    var t=topic(id);
    if(!t){location.hash='#home';return}
    var lvls=['A','B','C'].filter(function(x){return t.levels[x]});
    if(lvls.indexOf(L)<0)L=lvls[0];
    var lv=t.levels[L],au=ET.audioList(t),h='';
    h+='<a class="back" href="#unstuck">← 막힘 풀기</a><h2 tabindex="-1">'+esc(t.id)+'</h2><p class="lead">'+esc(t.sub)+'</p>';
    if(lvls.length>1)h+='<div class="tabs lv" role="tablist">'+lvls.map(function(x){return '<button role="tab" aria-selected="'+(x===L)+'" data-l="'+x+'">'+x+'<small>'+LV[x]+'</small></button>'}).join('')+'</div>';
    else h+='<div class="onelv"><b>'+L+'</b> '+LV[L]+'</div>';
    h+='<p class="lvnote">'+esc(LVN[L])+'</p>';
    h+='<section class="step"><h3><span class="no">1</span>막혔던 순간</h3><p>'+esc(lv.scene)+'</p></section>';
    h+='<section class="step"><h3><span class="no">2</span>그림</h3><div class="art">'+ART.render(lv.art)+'</div><p class="capt">'+esc(lv.caption)+'</p><div id="sl"></div></section>';
    h+='<section class="step"><h3><span class="no">3</span>직접 해 보기</h3><div id="pl"></div></section>';
    h+='<section class="step aha"><h3><span class="no">4</span>아하, 한 줄</h3><p class="ahal">'+esc(lv.aha)+'</p>'+(lv.reason?'<p class="why"><b>이유 한 줄 · '+esc(lv.reason.kind)+'</b> '+esc(lv.reason.text)+'</p>':'')+'</section>';
    var i=lvls.indexOf(L);
    h+='<div class="steps">'+(i<lvls.length-1?'<button class="btn" id="up">이미 아는 내용이에요. 한 층 위로</button>':'')+(i>0?'<button class="btn soft" id="down">너무 어려워요. 한 층 아래로</button>':'')+'</div>';
    view.innerHTML='<section>'+h+'</section>';
    var sl=view.querySelector('#sl'),pl=view.querySelector('#pl');
    function audioFor(en){var a=au.filter(function(x){return x.en===en&&x.level===L})[0];return a?a.path:''}
    (lv.sentences||[]).forEach(function(s){
      var mini=s.link?ART.render({type:'link',words:s.link.words,links:s.link.links},true):s.beat?ART.render({type:'beat',words:s.beat},true):'';
      sl.appendChild(sentCard(s.en,s.ko,t.id,mini,audioFor(s.en)));
    });
    if(lv.games)pl.appendChild(games(lv.games));
    if(lv.sets){
      pl.insertAdjacentHTML('beforeend','<p class="gq">따라 말해 보세요. 한 문장씩, 이어서 두 문장이에요.</p>');
      lv.sets.forEach(function(st,k){
        var b=document.createElement('div');b.className='set';b.innerHTML='<p class="lbl">따라 말해 보세요 · '+(k+1)+'</p>';
        st.en.forEach(function(e,j){b.appendChild(sentCard(e,j===0?st.ko:'',t.id,'',audioFor(e)))});
        var ko=document.createElement('p');ko.className='ko';ko.textContent=st.ko;b.appendChild(ko);
        var bt=document.createElement('button');bt.className='btn say';bt.textContent='소리 내어 말했어요';
        var fb=document.createElement('p');fb.className='fb';fb.setAttribute('aria-live','polite');
        bt.onclick=function(){bt.disabled=true;bt.textContent='해냈어요!';fb.textContent='해냈어요! 정말 잘하셨어요.';fb.className='fb ok'};
        b.appendChild(bt);b.appendChild(fb);pl.appendChild(b);
      });
      if(lv.school)pl.insertAdjacentHTML('beforeend','<details class="school"><summary>학교에서는 “'+esc(lv.school.term)+'”라고 해요</summary><p>'+esc(lv.school.text)+'</p></details>');
    }
    function go(x){history.replaceState(null,'','#t/'+encodeURIComponent(id)+'/'+x);topicView(id,x);window.scrollTo(0,0)}
    view.querySelectorAll('.lv button').forEach(function(b){b.onclick=function(){go(b.dataset.l)}});
    var up=view.querySelector('#up'),dn=view.querySelector('#down');
    if(up)up.onclick=function(){go(lvls[i+1])};if(dn)dn.onclick=function(){go(lvls[i-1])};
  }

  /* ---------- 7일 챌린지 · 문장첩 ---------- */
  function challenge(){
    var cs=getJ('et_chal',{}),list=ET.challenge,n=list.filter(function(c){return cs[c.day]}).length,firstUndone=(list.filter(function(c){return !cs[c.day]})[0]||{}).day;
    var h='<a class="back" href="#home">처음으로</a><h2>7일 첫 문장 챌린지</h2><p class="lead">하루에 한 문장이면 충분해요. 하루 쉬어도 괜찮아요. 처음부터 다시 하지 않아요.</p><p class="prog">'+n+'/7 해냈어요</p>';
    h+=list.map(function(c){
      var done=cs[c.day];
      return '<details class="day'+(done?' done':'')+'"'+(c.day===firstUndone?' open':'')+'><summary><span class="dn">'+c.day+'일째</span><span class="de">'+esc(c.en)+'</span>'+(done?'<span class="dk">해냈어요</span>':'')+'</summary><div class="db" data-d="'+c.day+'"><p class="ko">'+esc(c.ko)+'</p><p class="tip">'+esc(c.tip)+'</p></div></details>';
    }).join('');
    view.innerHTML='<section>'+h+'</section>';
    view.querySelectorAll('.db').forEach(function(db){
      var c=list.filter(function(x){return x.day==db.dataset.d})[0];
      db.appendChild(sentCard(c.en,c.ko,'7일 챌린지',''));
      var bt=document.createElement('button');bt.className='btn say';bt.textContent=cs[c.day]?'해냈어요!':'소리 내어 말했어요';bt.disabled=!!cs[c.day];
      bt.onclick=function(){var s=getJ('et_chal',{});s[c.day]=1;setJ('et_chal',s);challenge();toast('해냈어요! 정말 잘하셨어요.')};
      db.appendChild(bt);
    });
  }
  function notebook(){
    var n=notes();
    var h='<a class="back" href="#home">처음으로</a><h2>내 문장첩</h2><p class="lead">마음에 든 문장을 모아 두는 곳이에요. 기록은 이 화면에만 저장돼요.</p>';
    h+=n.length?'<div id="nl"></div>':'<p class="empty">아직 담은 문장이 없어요. 마음에 드는 문장 옆의 “문장첩에 담기”를 눌러 보세요.</p>';
    view.innerHTML='<section>'+h+'</section>';
    var nl=view.querySelector('#nl');
    if(nl)n.forEach(function(x,i){
      var d=document.createElement('div');d.className='sent';
      d.innerHTML='<div class="sen"><div class="en">'+esc(x.en)+'</div>'+(x.ko?'<div class="ko">'+esc(x.ko)+'</div>':'')+(x.from?'<div class="from">'+esc(x.from)+'</div>':'')+'</div><div class="acts"><button class="mbtn">지우기</button></div>';
      d.querySelector('button').onclick=function(){var a=notes();a.splice(i,1);setJ('et_notes',a);notebook()};
      nl.appendChild(d);
    });
  }

  /* ---------- 오늘의 마당 ---------- */
  function madang(){
    view.innerHTML='<section><h2>오늘의 마당</h2><p class="lead">하루 한 번, 가볍게 놀러 오세요.</p><div class="row wrap">'+MADANG.map(function(m){return '<a class="pc" href="#madang/'+m[0]+'"><div class="pic" style="background:'+m[3]+'">'+MIC[m[0]]+'</div><div class="cap"><b>'+m[1]+'</b><span>'+m[2]+'</span></div></a>'}).join('')+'</div></section>';
  }
  function dayNo(){var d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
  function zodiac(){
    var Z=ET.madang.zodiac,saved=get('et_zodiac'),yrs=[];
    var h='<a class="back" href="#madang">← 오늘의 마당</a><h2>띠 운세</h2><p class="badge">재미로 보세요</p><p class="lead">'+esc(Z.note)+'</p>'
      +'<form class="yform" id="yf"><label for="yr">태어난 해</label><div class="yrow"><input id="yr" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="예: 1965" autocomplete="off"><button class="btn main" type="submit">띠 찾기</button></div></form>'
      +'<p class="mute" id="yerr" role="status"></p><p class="mute">'+esc(Z.newYear)+'</p>'
      +'<p class="pick">또는 띠를 직접 골라요</p><div class="grid" id="zg">'+Z.animals.map(function(a,i){var ys=[];for(var y=1948+((i-(1948-4))%12+12)%12;y<=2012;y+=12)ys.push(y);return '<button class="gb" data-i="'+i+'"><b>'+a.name+'띠</b><small>'+ys.slice(0,3).join('·')+'…</small></button>'}).join('')+'</div><div id="zres"></div>';
    view.innerHTML='<section>'+h+'</section>';
    function show(i){
      set('et_zodiac',String(i));var a=Z.animals[i],dn=dayNo();
      var b=a.before[(dn+i*5)%7],c=a.after[(dn*3+i+Math.floor(dn/7))%7];
      view.querySelectorAll('#zg .gb').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.i==i)});
      view.querySelector('#zres').innerHTML='<div class="fort"><div class="fh">'+a.name+'띠 · '+a.en+'</div><p>'+esc(b)+' '+esc(c)+'</p><small>재미로 보세요 · 오늘('+today()+') 기준이에요</small></div>';
    }
    view.querySelectorAll('#zg .gb').forEach(function(b){b.onclick=function(){show(+b.dataset.i)}});
    view.querySelector('#yf').onsubmit=function(e){e.preventDefault();var y=parseInt(view.querySelector('#yr').value,10),er=view.querySelector('#yerr'),max=new Date().getFullYear();
      if(!y||y<1900||y>max){er.textContent='1900~'+max+' 사이의 해를 적어 주세요.';return}
      er.textContent='';show(((y-4)%12+12)%12)};
    if(saved!==null&&saved!==''&&Z.animals[+saved])show(+saved);
  }
  function names(){
    var N=ET.madang.names,h='<a class="back" href="#madang">← 오늘의 마당</a><h2>내 영어 이름</h2><p class="lead">마음에 드는 이름을 눌러 보세요. 바꿔도 괜찮아요.</p><div id="nres" class="nres" aria-live="polite"></div><div class="grid names">'+N.map(function(n){return '<button class="gb">'+esc(n)+'</button>'}).join('')+'</div>';
    view.innerHTML='<section>'+h+'</section>';
    view.querySelectorAll('.names .gb').forEach(function(b){b.onclick=function(){
      view.querySelectorAll('.names .gb').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      var n=b.textContent,r=view.querySelector('#nres');r.innerHTML='';
      r.appendChild(sentCard('My name is '+n+'.','제 이름은 '+n+'이에요.','내 영어 이름'));
      r.appendChild(sentCard("Nice to meet you. I'm "+n+'.','만나서 반갑습니다. 저는 '+n+'이에요.','내 영어 이름'));
    }});
  }
  function menu(){
    var M=ET.madang.menu,n=M.length,sl=360/n,cols=['#f6b877','#a7d29a','#fdf1de'],w='';
    for(var i=0;i<n;i++){var a1=(i*sl-90)*Math.PI/180,a2=((i+1)*sl-90)*Math.PI/180,R=100;
      w+='<path d="M0 0L'+(R*Math.cos(a1)).toFixed(2)+' '+(R*Math.sin(a1)).toFixed(2)+'A'+R+' '+R+' 0 0 1 '+(R*Math.cos(a2)).toFixed(2)+' '+(R*Math.sin(a2)).toFixed(2)+'Z" fill="'+cols[i%3]+'" stroke="#173b2a" stroke-width="1.2"/>'}
    view.innerHTML='<section><a class="back" href="#madang">← 오늘의 마당</a><h2>메뉴 룰렛</h2><p class="lead">돌려서 나온 메뉴를 영어 한 문장으로 말해 봐요.</p><div class="wheelbox"><svg class="ptr" viewBox="0 0 40 30" aria-hidden="true"><path d="M4 4h32L20 28z" fill="#e9893f" stroke="#173b2a" stroke-width="3" stroke-linejoin="round"/></svg><svg class="wheel" id="wh" viewBox="-104 -104 208 208" role="img" aria-label="메뉴 룰렛">'+w+'<circle r="14" fill="#fff" stroke="#173b2a" stroke-width="3"/></svg></div><button class="btn main big" id="spin">돌리기</button><div id="mres" aria-live="polite"></div></section>';
    var wh=view.querySelector('#wh'),sp=view.querySelector('#spin'),res=view.querySelector('#mres'),rot=0,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    sp.onclick=function(){
      var idx=Math.floor(Math.random()*n);sp.disabled=true;res.innerHTML='';
      rot=(Math.floor(rot/360)+5)*360+(360-(idx+.5)*sl);
      wh.style.transition=reduce?'none':'transform 3s cubic-bezier(.15,.7,.2,1)';wh.style.transform='rotate('+rot+'deg)';
      setTimeout(function(){
        var m=M[idx];res.innerHTML='<div class="mres"><div class="mk">'+esc(m.ko)+'</div></div>';
        res.firstChild.appendChild(sentCard("I'd like "+m.en+'.','저는 '+m.ko+' 주세요.','메뉴 룰렛'));
        sp.disabled=false;sp.textContent='다시 돌리기';
      },reduce?0:3100);
    };
  }

  /* ---------- 레벨테스트 ---------- */
  function test(){
    var Q=ET.test,ans=[],i=0;
    view.innerHTML='<section><h2>나는 어디서 막혔나?</h2><p class="lead">12문항, 3분이면 돼요. 글로만 풀어요. 모르면 “잘 모르겠어요”를 눌러도 괜찮아요. 맞고 틀리는 건 보여 드리지 않아요.</p><div id="tq"></div></section>';
    var box=view.querySelector('#tq');
    function ask(){
      if(i>=Q.length)return result();
      var q=Q[i];
      box.innerHTML='<p class="prog">'+(i+1)+' / '+Q.length+'</p><div class="game"><p class="gq">'+esc(q.q)+'</p><div class="opts">'+q.opts.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'<button class="opt skip" data-k="-1">잘 모르겠어요</button></div></div>';
      box.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){ans.push(+b.dataset.k);i++;ask()}});
    }
    function result(){
      var sc={},order=[];
      Q.forEach(function(q,k){if(!(q.tag in sc)){sc[q.tag]=0;order.push(q.tag)}if(ans[k]===q.a)sc[q.tag]++});
      var total=Q.filter(function(q,k){return ans[k]===q.a}).length;
      var weak=order.slice().sort(function(a,b){return sc[a]-sc[b]||order.indexOf(a)-order.indexOf(b)}).slice(0,2);
      var L=total<=6?'A':total<=10?'B':'C',T=TOPICS().filter(function(t){return t.levels[L]}).length?L:'A';
      var h='<div class="res"><h3>어느 층에서 시작하면 편할까요?</h3><p class="big">'+T+'층 · '+LV[T]+'에서 시작하면 편할 것 같아요.</p><p class="mute">참고용 안내예요. 컨디션에 따라 달라질 수 있어요. 어느 층이든 언제든 오르내릴 수 있어요.</p><h3>막혔을 수 있는 곳</h3><div class="row wrap">';
      weak.forEach(function(w){var t=topic(w);if(!t)return;var lv=t.levels[T]?T:'A';h+='<a class="pc" href="#t/'+esc(t.id)+'/'+lv+'"><div class="pic" style="background:'+t.bg+'">'+ART.card(t.icon)+'</div><div class="cap"><b>'+esc(t.id)+'</b><span>'+esc(t.sub)+'</span></div></a>'});
      h+='</div><div class="steps"><a class="btn main" href="#challenge">7일 첫 문장 챌린지 해 보기</a><button class="btn soft" id="again">다시 해 보기</button></div></div>';
      box.innerHTML=h;box.querySelector('#again').onclick=test;
    }
    ask();
  }

  /* ---------- 수업·교재 / 후기 / 선생님 ---------- */
  function cls(){
    var c=S.classes||{};
    view.innerHTML='<section><h2>수업·교재</h2>'+(c.text?'<p class="lead">'+esc(c.text)+'</p>':'')+'<div class="steps">'+(c.applyUrl?'<a class="btn main" href="'+esc(c.applyUrl)+'" rel="noopener">수업 신청하기</a>':'')+(c.bookUrl?'<a class="btn" href="'+esc(c.bookUrl)+'" rel="noopener">교재 보기</a>':'')+'</div></section>';
  }
  function reviews(){view.innerHTML='<section><a class="back" href="#home">처음으로</a><h2>후기</h2>'+S.reviews.map(function(r){return '<blockquote class="rv"><p>'+esc(r.text)+'</p><footer>'+esc(r.name||'')+'</footer></blockquote>'}).join('')+'</section>'}
  function teacher(){var t=S.teacher;view.innerHTML='<section><a class="back" href="#home">처음으로</a><h2>선생님 소개</h2>'+(t.name?'<p class="lead"><b>'+esc(t.name)+'</b></p>':'')+(t.text||[]).map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</section>'}

  /* ---------- 화면 이동 ---------- */
  function route(){
    var raw=decodeURIComponent((location.hash||'#home').slice(1)),p=raw.split('/'),k=p[0],nav='';
    if(k==='t'){topicView(p[1],p[2]);nav='unstuck'}
    else if(k==='course'){course();nav='course'}
    else if(k==='unstuck'){unstuck();nav='unstuck'}
    else if(k==='madang'){nav='madang';({zodiac:zodiac,name:names,menu:menu})[p[1]]?({zodiac:zodiac,name:names,menu:menu})[p[1]]():madang()}
    else if(k==='test'){test();nav='test'}
    else if(k==='class'&&hasClass()){cls();nav='class'}
    else if(k==='review'&&hasReviews())reviews();
    else if(k==='teacher'&&hasTeacher())teacher();
    else if(k==='challenge'){challenge();nav='course'}
    else if(k==='notebook'){notebook();nav='course'}
    else home();
    mark(nav);window.scrollTo(0,0);
    var h2=view.querySelector('h2');if(h2){h2.setAttribute('tabindex','-1');try{h2.focus({preventScroll:true})}catch(e){}}
  }
  ET.load(function(){S=ET.site||{};buildBar();window.addEventListener('hashchange',route);route()});
})();
