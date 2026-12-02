(function(){
  var root=document.documentElement;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  // 글자 크기
  function size(n){root.setAttribute('data-size',n);set('et_size',n);
    document.querySelectorAll('.sz button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n==n)})}
  document.querySelectorAll('.sz button').forEach(function(b){b.onclick=function(){size(b.dataset.n)}});
  size(get('et_size')||'0');
  // 높은 대비
  var hc=document.getElementById('hc');
  function contrast(v){if(v=='1')root.setAttribute('data-contrast','1');else root.removeAttribute('data-contrast');set('et_hc',v);hc.setAttribute('aria-pressed',v=='1')}
  hc.onclick=function(){contrast(get('et_hc')=='1'?'0':'1')};contrast(get('et_hc')||'0');
  // 화면 이동 (#home #course #unstuck #madang #test #class #review #teacher)
  var names=['home','course','unstuck','madang','test','class','review','teacher'];
  function route(){
    var h=decodeURIComponent((location.hash||'#home').slice(1));var topic=null;
    if(h.indexOf('t/')===0){topic=h.slice(2);h='topic';}
    if(names.concat(['topic']).indexOf(h)<0)h='home';
    if(topic){document.getElementById('tt').textContent=topic;setLevel('A');}
    document.querySelectorAll('.scr').forEach(function(s){s.classList.toggle('on',s.id==='s-'+h)});
    document.querySelectorAll('.bar a').forEach(function(a){
      if(a.getAttribute('href')==='#'+h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    window.scrollTo(0,0);
  }
  var lvNote={A:'입 떼기: 3~5단어. 그림을 먼저 봐요.',B:'문장 늘리기: 6~9단어로 길게 말해요.',C:'말하기: 두 문장을 이어서 말해요.'};
  var order=['A','B','C'],cur='A';
  function setLevel(l){cur=l;document.querySelectorAll('.lv button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.l===l)});
    var n=document.getElementById('lvn');if(n)n.textContent=lvNote[l];
    var u=document.getElementById('up'),d=document.getElementById('down');if(u)u.hidden=(l==='C');if(d)d.hidden=(l==='A');}
  document.querySelectorAll('.lv button').forEach(function(b){b.onclick=function(){setLevel(b.dataset.l)}});
  var up=document.getElementById('up'),dn=document.getElementById('down');
  if(up)up.onclick=function(){setLevel(order[Math.min(2,order.indexOf(cur)+1)])};
  if(dn)dn.onclick=function(){setLevel(order[Math.max(0,order.indexOf(cur)-1)])};
  window.addEventListener('hashchange',route);route();
  // 3층 탭
  document.querySelectorAll('.tabs').forEach(function(t){
    t.querySelectorAll('button').forEach(function(b){b.onclick=function(){
      t.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
      var box=t.nextElementSibling;box.textContent=b.dataset.t}})});
})();
