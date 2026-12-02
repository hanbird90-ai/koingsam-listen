/* 데이터 목록. 주제를 추가하려면 data/ 안에 파일을 만들고 아래 files 에 이름만 한 줄 적으세요. 코드는 고치지 않아도 됩니다. */
(function(){
  var me=document.currentScript;
  var base=me&&me.src?me.src.replace(/[^\/]*$/,''):'data/';
  var ET=window.ET={topics:[],madang:{},challenge:[],test:[],site:{},
    files:[
      'site.js',
      't-order.js','t-linking.js','t-prep.js','t-article.js','t-be.js','t-thirds.js','t-verbform.js','t-basicverbs.js','t-phrasal.js','t-rhythm.js',
      'madang.js','challenge.js','leveltest.js'
    ]};
  /* 데이터를 모두 불러온 뒤 cb 실행 */
  ET.load=function(cb){
    var i=0;
    (function next(){
      if(i>=ET.files.length){ET.topics.sort(function(a,b){return a.n-b.n});cb();return}
      var s=document.createElement('script');s.src=base+ET.files[i++];
      s.onload=next;s.onerror=next;document.head.appendChild(s);
    })();
  };
})();
/* 소리 파일 위치 규칙: audio/<주제 slug>/<번호 2자리>.mp3 (번호는 A층 문장 → B층 문장 → C층 문장 순서) */
ET.audioList=function(t){
  var out=[],n=0;
  ['A','B','C'].forEach(function(L){
    var lv=t.levels[L];if(!lv)return;
    var push=function(en,ko){n++;out.push({level:L,en:en,ko:ko,n:n,path:'audio/'+t.slug+'/'+(n<10?'0':'')+n+'.mp3'})};
    (lv.sentences||[]).forEach(function(s){push(s.en,s.ko)});
    (lv.sets||[]).forEach(function(st){st.en.forEach(function(e){push(e,'')})});
  });
  return out;
};
