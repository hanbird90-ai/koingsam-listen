/* 데이터 목록과 정리 도구. 주제를 추가하려면 data/ 안에 파일을 만들고 아래 files 에 이름만 한 줄 적으세요. 코드는 고치지 않아도 됩니다. */
(function(){
  var me=document.currentScript;
  var base=me&&me.src?me.src.replace(/[^\/]*$/,''):'data/';
  var ET=window.ET={topics:[],madang:{},challenge:[],test:[],site:{},pron:[],
    files:[
      'site.js',
      't-order.js','t-prep.js','t-article.js','t-be.js','t-thirds.js','t-verbform.js','t-basicverbs.js','t-phrasal.js',
      't-linking.js','t-rhythm.js','t-pron.js',
      'madang.js','challenge.js','leveltest.js'
    ]};
  /* 6단계: 키 → 이름 */
  ET.LEVELS=['A','A1','B','B1','C','C1'];
  ET.LV={
    A:{name:'새싹',note:'3~5단어. 그림을 먼저 봐요.'},
    A1:{name:'줄기',note:'5~7단어. 한 가지만 덧붙여요.'},
    B:{name:'가지',note:'7~9단어. 어디서·언제를 붙여요.'},
    B1:{name:'잎',note:'두 문장을 이어서 말해요.'},
    C:{name:'꽃',note:'한 상황을 세 문장으로 말해요.'},
    C1:{name:'열매',note:'내 이야기를 자연스러운 속도로 말해요.'}};
  ET.lvLabel=function(k){return ET.LV[k].name+' · '+k};
  ET.lvParen=function(k){return ET.LV[k].name+'('+k+')'};
  /* 철자만으로 어림한 "이어지는 곳"(자음 끝 + 모음 시작). 쉼표·마침표 뒤는 끊는다. */
  ET.linkFlags=function(en){
    var w=en.split(/\s+/),f=[];
    for(var i=0;i<w.length-1;i++){
      var a=w[i],b=w[i+1];
      if(/[,.?!;]$/.test(a)){f.push(0);continue}
      var c=a.replace(/[^A-Za-z']/g,'').toLowerCase(),n=b.replace(/[^A-Za-z']/g,'').toLowerCase(),e=c.slice(-1);
      var cons=/[bcdfgjklmnpqrstvxz]/.test(e)||(c.length>3&&/[^aeiou]e$/.test(c)&&!/ee$/.test(c));
      f.push(cons&&/^[aeiou]/.test(n)?1:0);
    }
    return f;
  };
  /* 주제 한 개를 정리해서 등록. 입력 약어: sc 장면, cp 그림 설명, art, s 문장[[영어,한국어,(x)]], sets 두 문장 묶음들, g 놀이, a 아하, school, pr */
  ET.addTopic=function(t){
    var lv={};
    Object.keys(t.lv).forEach(function(k){
      var c=t.lv[k],flat=[],
      o={scene:c.sc,caption:c.cp,art:c.art||t.art,aha:c.a,reason:c.rs||t.reason,school:c.school?{term:c.school[0],text:c.school[1]}:null,prompt:c.pr||'',sentences:null,sets:null};
      var mk=function(p){
        var s={en:p[0],ko:p[1]||''},x=p[2],w=p[0].split(/\s+/);
        if(t.mini==='link')s.link={words:w,links:x?String(x).split('').map(Number):ET.linkFlags(p[0])};
        else if(t.mini==='beat'&&x)s.beat=w.map(function(v,i){return [v,+String(x).charAt(i)]});
        return s;
      };
      if(c.s){o.sentences=c.s.map(mk);flat=o.sentences.slice()}
      if(c.sets){o.sets=c.sets.map(function(st){return st.map(mk)});o.sets.forEach(function(st){flat=flat.concat(st)})}
      o.games=(c.g||[]).map(function(g){
        if(g[0]==='o'){var s=flat[g[1]];return {t:'order',ko:s.ko,words:s.en.split(/\s+/)}}
        return {t:'pick',q:g[1],opts:g[2],a:g[3]};
      });
      lv[k]=o;
    });
    t.levels=lv;t.section=t.section||'unstuck';ET.topics.push(t);
  };
  ET.load=function(cb){
    var i=0;
    (function next(){
      if(i>=ET.files.length){ET.topics.sort(function(a,b){return a.n-b.n});cb();return}
      var s=document.createElement('script');s.src=base+ET.files[i++];
      s.onload=next;s.onerror=next;document.head.appendChild(s);
    })();
  };
  /* 소리 파일 위치 규칙: audio/<주제 slug>/<번호 2자리>.mp3 (번호는 새싹 A → 줄기 A1 → 가지 B → 잎 B1 → 꽃 C → 열매 C1 순서의 문장 차례) */
  ET.audioList=function(t){
    var out=[],n=0;
    ET.LEVELS.forEach(function(L){
      var lv=t.levels[L];if(!lv)return;
      var push=function(s){n++;out.push({level:L,en:s.en,ko:s.ko,n:n,path:'audio/'+t.slug+'/'+(n<10?'0':'')+n+'.mp3'})};
      (lv.sentences||[]).forEach(push);
      (lv.sets||[]).forEach(function(st){st.forEach(push)});
    });
    return out;
  };
})();
