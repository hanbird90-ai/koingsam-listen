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
    var h=(location.hash||'#home').slice(1);if(names.indexOf(h)<0)h='home';
    document.querySelectorAll('.scr').forEach(function(s){s.classList.toggle('on',s.id==='s-'+h)});
    document.querySelectorAll('.bar a').forEach(function(a){
      if(a.getAttribute('href')==='#'+h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);route();
  // 3층 탭
  document.querySelectorAll('.tabs').forEach(function(t){
    t.querySelectorAll('button').forEach(function(b){b.onclick=function(){
      t.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});
      var box=t.nextElementSibling;box.textContent=b.dataset.t}})});
})();
