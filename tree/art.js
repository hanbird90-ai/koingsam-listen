/* 영어 나무 그림 도구: 모든 그림은 직접 그린 SVG. 굵은 테두리·둥근 모서리·숲색 계열로 통일 */
(function(){
  var INK='#173b2a',F='font-family="Pretendard Variable,Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif"';
  var ST='stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var C={wash:'#e3efe7',leaf:'#6aa56b',lite:'#a7d29a',fruit:'#e9893f',peach:'#f6b877',cream:'#fdf1de',sand:'#f3dcbb',sky:'#bcd9ea',skin:'#f5cfa0',white:'#fff'};
  var ROLE={who:C.lite,do:C.peach,what:C.sky,extra:'#efe3c2'};
  var ROLENAME={who:'누가',do:'한다',what:'무엇을',extra:'어디서·언제'};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function tw(s,z){var w=0;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);w+=c>=0x1100?z*.98:(c===32?z*.32:z*.6)}return w}
  function txt(x,y,s,z,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'middle')+'" font-size="'+z+'" font-weight="'+(o.w||800)+'" fill="'+(o.f||INK)+'" '+F+'>'+esc(s)+'</text>'}
  function svg(w,h,body,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label||'그림')+'" preserveAspectRatio="xMidYMid meet">'+body+'</svg>'}

  /* ① 순서 블록: 같은 역할은 같은 색 */
  function blocks(sp){
    var rows=sp.rows,y=8,out='',used={};
    rows.forEach(function(r){
      out+=txt(10,y+12,r.tag,12,{a:'start',f:'#5d6f66',w:700});
      var z=17,gap=6,ws=r.parts.map(function(p){return tw(p[0],z)+24});
      var tot=ws.reduce(function(a,b){return a+b},0)+gap*(ws.length-1),k=Math.min(1,296/tot),x=(320-tot*k)/2;
      out+='<g transform="translate('+x+' '+(y+20)+') scale('+k+')">';
      var cx=0;
      r.parts.forEach(function(p,i){
        used[p[1]]=1;
        out+='<rect x="'+cx+'" y="0" width="'+ws[i]+'" height="40" rx="11" fill="'+ROLE[p[1]]+'" '+ST+'/>'+txt(cx+ws[i]/2,26,p[0],z)
          +'<circle cx="'+(cx+8)+'" cy="0" r="9" fill="'+INK+'"/>'+txt(cx+8,4.5,String(i+1),12,{f:'#fff'});
        cx+=ws[i]+gap;
      });
      out+='</g>';y+=76;
    });
    var lx=14;
    out+='<g>';
    ['who','do','what','extra'].forEach(function(k){
      if(!used[k])return;
      out+='<rect x="'+lx+'" y="'+(y+2)+'" width="14" height="14" rx="4" fill="'+ROLE[k]+'" '+ST.replace('stroke-width="3"','stroke-width="2"')+'/>'+txt(lx+19,y+14,ROLENAME[k],13,{a:'start',w:700});
      lx+=34+tw(ROLENAME[k],13);
    });
    out+='</g>';
    return svg(320,y+24,out,sp.label||'단어 블록 그림');
  }

  /* ② in / on / at */
  function pIn(){return '<rect x="22" y="40" width="56" height="46" rx="8" fill="#e6d2ae" '+ST+'/><circle cx="50" cy="52" r="14" fill="'+C.fruit+'" '+ST+'/><path d="M20 62h60l-5 26a5 5 0 0 1-5 4H30a5 5 0 0 1-5-4z" fill="'+C.sand+'" '+ST+'/>'}
  function pOn(){return '<rect x="12" y="66" width="76" height="9" rx="4" fill="#d9b98a" '+ST+'/><path d="M22 75v18M78 75v18" '+ST+'/><rect x="30" y="42" width="40" height="24" rx="5" fill="'+C.leaf+'" '+ST+'/><path d="M38 42v24" '+ST.replace('3','2')+'/>'}
  function pAt(){return '<rect x="10" y="24" width="80" height="66" rx="10" fill="#e8f1e0" '+ST+'/><path d="M10 58h80M40 24v66M66 24v34" stroke="#b9d3b0" stroke-width="3"/><path d="M50 78c-10-12-14-17-14-23a14 14 0 0 1 28 0c0 6-4 11-14 23z" fill="'+C.fruit+'" '+ST+'/><circle cx="50" cy="55" r="5" fill="#fff"/>'}
  function pClock(){return '<circle cx="50" cy="56" r="34" fill="#fff" '+ST+'/><path d="M50 56V32M50 56l-17 10" '+ST+' stroke-width="4"/><circle cx="50" cy="56" r="4" fill="'+INK+'"/>'}
  function pCal(){return '<rect x="14" y="26" width="72" height="64" rx="9" fill="#fff" '+ST+'/><path d="M14 46h72" '+ST+'/><rect x="14" y="26" width="72" height="20" rx="9" fill="'+C.fruit+'" '+ST+'/>'+txt(50,78,'Mon',22)+'<path d="M32 20v12M68 20v12" '+ST+'/>'}
  function pMonth(){var g='';for(var r=0;r<3;r++)for(var c=0;c<5;c++)g+='<rect x="'+(22+c*12)+'" y="'+(46+r*12)+'" width="9" height="9" rx="2" fill="'+(r==1&&c==2?C.fruit:C.lite)+'"/>';return '<rect x="12" y="28" width="76" height="62" rx="9" fill="#fff" '+ST+'/><path d="M12 44h76" '+ST+'/>'+g+'<rect x="30" y="86" width="0" height="0"/>'}
  function prep(sp){
    var set=sp.which==='time'?[[pClock(),'at','한 시각'],[pCal(),'on','날짜·요일'],[pMonth(),'in','긴 때(달·해)']]:[[pIn(),'in','속'],[pOn(),'on','위'],[pAt(),'at','지도의 한 점']];
    var o='';
    set.forEach(function(p,i){var x=6+i*104;o+='<g transform="translate('+x+' 6)">'+p[0]+txt(50,128,p[1],30,{f:C.fruit.replace('e9893f','b85f1a')})+txt(50,150,p[2],13,{w:700,f:'#3a4f45'})+'</g>'});
    return svg(320,166,o,sp.which==='time'?'시간: at 한 시각, on 날짜·요일, in 긴 때':'in은 상자 속 공, on은 탁자 위 책, at은 지도의 한 점');
  }

  /* ③ a / the */
  function apple(x,y,c,r){r=r||15;return '<path d="M'+x+' '+(y-r+2)+'q4-9 10-8" '+ST.replace('3','2.5')+' fill="none"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+ST+'/>'}
  function article(sp){
    var cols=[C.fruit,'#d96a5a','#e8b04a'],o='';
    [0,1].forEach(function(p){
      var x0=p*160+8;
      o+='<rect x="'+x0+'" y="6" width="144" height="104" rx="16" fill="'+(p?C.cream:C.wash)+'" '+ST+'/>';
      var xs=[40,80,120].map(function(v){return v+p*160-8+8});
      xs.forEach(function(x,i){o+=apple(x-4+(p?0:0),68,cols[i])});
      if(p){ // the: 손가락으로 가리키는 하나
        o+='<circle cx="'+(80+160-0)+'" cy="68" r="23" fill="none" stroke="'+C.fruit+'" stroke-width="4" stroke-dasharray="5 5"/>';
        o+='<path d="M226 96 C236 90 246 84 252 78" stroke="'+INK+'" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M226 96 C236 90 246 84 252 78" stroke="'+C.skin+'" stroke-width="9" stroke-linecap="round" fill="none"/>';
        o+='<ellipse cx="218" cy="100" rx="11" ry="9" fill="'+C.skin+'" '+ST+'/>';
      }else{
        o+='<path d="M20 100q0-8 8-8M20 100q0-8 8-8" fill="none"/>';
      }
      o+=txt(x0+72,142,p?'the':'a',34,{f:'#b85f1a'})+txt(x0+72,164,p?'서로 아는 그것':'여럿 중 아무거나',13.5,{w:700,f:'#3a4f45'});
    });
    return svg(320,174,o,'a는 여럿 중 아무거나, the는 손가락으로 가리키는 서로 아는 그것');
  }

  /* ④ 연음: 단어가 이어지는 모양 */
  function link(sp,mini){
    var z=mini?20:24,ws=sp.words.map(function(w){return tw(w,z)+22}),gap=14,tot=ws.reduce(function(a,b){return a+b},0)+gap*(ws.length-1);
    var k=Math.min(1,300/tot),x0=(320-tot*k)/2,H=mini?84:118,o='<g transform="translate('+x0+' 12) scale('+k+')">',cx=0,y=mini?8:14,bh=mini?42:48,xs=[];
    sp.words.forEach(function(w,i){
      xs.push(cx);
      o+='<rect x="'+cx+'" y="'+y+'" width="'+ws[i]+'" height="'+bh+'" rx="13" fill="#fff" '+ST+'/>'+txt(cx+ws[i]/2,y+bh*.68,w,z);
      cx+=ws[i]+gap;
    });
    (sp.links||[]).forEach(function(l,i){
      if(!l)return;
      var a=xs[i]+ws[i]-14,b=xs[i+1]+14,my=y+bh+(mini?22:30);
      o+='<path d="M'+a+' '+(y+bh+4)+'Q'+((a+b)/2)+' '+my+' '+b+' '+(y+bh+4)+'" fill="none" stroke="'+C.fruit+'" stroke-width="5" stroke-linecap="round"/>';
    });
    o+='</g>';
    if(!mini)o+=txt(160,H-6,'주황 선이 있는 곳은 한 덩어리로 이어져요',13.5,{w:700,f:'#3a4f45'});
    return svg(320,H,o,'단어가 이어지는 모양: '+sp.words.join(' '));
  }

  /* ⑤ 영어 박자: 힘 주는 단어는 큰 점 */
  function beat(sp,mini){
    var ws=sp.words,gap=10,sz=function(s){return s?(mini?25:30):(mini?17:20)};
    var cells=ws.map(function(w){return Math.max(tw(w[0],sz(w[1])),22)+12}),tot=cells.reduce(function(a,b){return a+b},0)+gap*(cells.length-1);
    var k=Math.min(1,304/tot),x0=(320-tot*k)/2,H=mini?92:128,base=mini?72:92,o='<g transform="translate('+x0+' 0) scale('+k+')">',cx=0,pts=[];
    ws.forEach(function(w,i){
      var mid=cx+cells[i]/2,r=w[1]?(mini?11:13):5;pts.push([mid,(mini?18:26)]);
      o+=txt(mid,base,w[0],sz(w[1]),{w:w[1]?900:600,f:w[1]?INK:'#5d6f66'});
      cx+=cells[i]+gap;
    });
    var path='M'+pts.map(function(p){return p[0]+' '+p[1]}).join('L');
    o+='<path d="'+path+'" fill="none" stroke="'+C.lite+'" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>';
    ws.forEach(function(w,i){var p=pts[i];o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(w[1]?(mini?11:13):5)+'" fill="'+(w[1]?C.fruit:C.lite)+'" '+(w[1]?ST:'stroke="'+INK+'" stroke-width="2"')+'/>'});
    o+='</g>';
    if(!mini)o+=txt(160,H-6,'큰 점은 힘주어 길게, 작은 점은 가볍게',13.5,{w:700,f:'#3a4f45'});
    return svg(320,H,o,'영어 박자: 큰 점이 힘주는 단어');
  }

  /* ⑥ 그림 카드(작은 그림 + 큰 글씨 + 작은 글씨) */
  var person=function(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="-20" r="10" fill="'+C.skin+'" '+ST+'/><path d="M-15 12v-14a15 12 0 0 1 30 0v14z" fill="'+(c||C.leaf)+'" '+ST+'/></g>'};
  var ICON={
    person1:function(){return person(35,38,1.15)},
    person1b:function(){return person(35,38,1.15,C.peach)},
    personMany:function(){return person(16,40,.8,C.lite)+person(54,40,.8,C.lite)+person(35,34,.95,C.leaf)},
    me:function(){return person(35,38,1.15,C.lite)+'<path d="M12 50l-4 4" stroke="none"/>'},
    bulbOn:function(){return '<path d="M35 6v-0M10 22h-6M60 22h6M16 8l-5-4M54 8l5-4" '+ST+' stroke="'+C.fruit+'" stroke-width="4"/><circle cx="35" cy="26" r="17" fill="#ffe08a" '+ST+'/><rect x="27" y="42" width="16" height="12" rx="3" fill="#cfd8d1" '+ST+'/>'},
    bulbOff:function(){return '<circle cx="35" cy="26" r="17" fill="#e4e8e3" '+ST+'/><rect x="27" y="42" width="16" height="12" rx="3" fill="#cfd8d1" '+ST+'/>'},
    arrowUp:function(){return '<circle cx="35" cy="46" r="10" fill="'+C.fruit+'" '+ST+'/><path d="M35 34V6M23 18l12-12 12 12" fill="none" '+ST+' stroke-width="5"/>'},
    arrowDown:function(){return '<path d="M35 6v28M23 22l12 12 12-12" fill="none" '+ST+' stroke-width="5"/><circle cx="35" cy="46" r="10" fill="'+C.fruit+'" '+ST+'/>'},
    arrowBack:function(){return '<path d="M62 30H12M26 14L10 30l16 16" fill="none" '+ST+' stroke="'+C.fruit+'" stroke-width="6"/>'},
    giftIn:function(){return '<rect x="4" y="22" width="26" height="26" rx="5" fill="'+C.cream+'" '+ST+'/><path d="M17 22v26M4 34h26" '+ST+'/><path d="M34 35h16M44 28l8 7-8 7" fill="none" '+ST+' stroke="'+C.fruit+'" stroke-width="4"/><circle cx="60" cy="35" r="8" fill="'+C.skin+'" '+ST+'/>'},
    bagTake:function(){return '<circle cx="14" cy="38" r="9" fill="'+C.fruit+'" '+ST+'/><path d="M26 38h14M34 31l8 7-8 7" fill="none" '+ST+' stroke-width="4"/><path d="M48 24h20l3 26H45z" fill="'+C.sand+'" '+ST+'/><path d="M53 24a5 6 0 0 1 10 0" fill="none" '+ST+'/>'},
    bricks:function(){return '<rect x="8" y="36" width="26" height="14" rx="3" fill="'+C.fruit+'" '+ST+'/><rect x="36" y="36" width="26" height="14" rx="3" fill="'+C.lite+'" '+ST+'/><rect x="22" y="20" width="26" height="14" rx="3" fill="'+C.sky+'" '+ST+'/>'},
    door:function(){return '<rect x="14" y="8" width="30" height="44" rx="5" fill="'+C.sand+'" '+ST+'/><circle cx="38" cy="32" r="2.5" fill="'+INK+'"/><path d="M50 30h16M60 23l8 7-8 7" fill="none" '+ST+' stroke-width="4"/>'},
    coat:function(){return '<path d="M20 12l-10 10 6 8 6-4v26h26V26l6 4 6-8-10-10-8 6h-14z" fill="'+C.lite+'" '+ST+'/>'}
  };
  function cards(sp){
    var it=sp.items,n=it.length,cols=n>3?2:n,rows=Math.ceil(n/cols),gap=10,cw=(300-gap*(cols-1))/cols,ch=n>3?96:140,o='';
    it.forEach(function(c,i){
      var cx=10+(i%cols)*(cw+gap),cy=8+Math.floor(i/cols)*(ch+gap),sc=n>3?.62:Math.min(1,(cw-8)/72);
      o+='<rect x="'+cx+'" y="'+cy+'" width="'+cw+'" height="'+ch+'" rx="16" fill="'+(c.hl?C.cream:'#fff')+'" '+ST+'/>';
      var iw=72*sc,ix=cx+(cw-iw)/2;
      o+='<g transform="translate('+ix+' '+(cy+(n>3?6:12))+') scale('+sc+')">'+(ICON[c.icon]||ICON.person1)()+'</g>';
      var bz=n>3?17:(cw<100?19:22);
      o+=txt(cx+cw/2,cy+(n>3?66:94),c.big,bz,{f:c.hl?'#b85f1a':INK})+(c.small?txt(cx+cw/2,cy+(n>3?86:120),c.small,12.5,{w:700,f:'#3a4f45'}):'');
    });
    return svg(320,rows*(ch+gap)+6,o,sp.label||'그림 카드');
  }

  function render(sp,mini){
    if(!sp)return '';
    var f={blocks:blocks,prep:prep,article:article,link:link,beat:beat,cards:cards}[sp.type];
    return f?f(sp,mini):'';
  }
  /* 첫 화면 주제 카드의 작은 그림(160x200) */
  var G=function(b){return '<svg viewBox="0 0 160 200" aria-hidden="true">'+b+'</svg>'};
  var CARD={
    order:function(){return '<rect x="20" y="40" width="50" height="34" rx="9" fill="'+C.lite+'" '+ST+'/><rect x="60" y="86" width="50" height="34" rx="9" fill="'+C.peach+'" '+ST+'/><rect x="96" y="132" width="50" height="34" rx="9" fill="'+C.sky+'" '+ST+'/><circle cx="26" cy="40" r="9" fill="'+INK+'"/><circle cx="66" cy="86" r="9" fill="'+INK+'"/><circle cx="102" cy="132" r="9" fill="'+INK+'"/>'+txt(26,44,'1',12,{f:'#fff'})+txt(66,90,'2',12,{f:'#fff'})+txt(102,136,'3',12,{f:'#fff'})},
    linking:function(){return '<rect x="12" y="56" width="52" height="36" rx="10" fill="#fff" '+ST+'/><rect x="72" y="56" width="32" height="36" rx="10" fill="#fff" '+ST+'/><rect x="112" y="56" width="38" height="36" rx="10" fill="#fff" '+ST+'/><path d="M52 98q14 22 30 0M96 98q14 22 26 0" fill="none" stroke="'+C.fruit+'" stroke-width="6" stroke-linecap="round"/>'},
    prep:function(){return '<g transform="translate(30 20) scale(1.0)">'+pIn()+'</g><g transform="translate(30 100) scale(1.0)"></g><g transform="translate(46 108) scale(.7)">'+pAt()+'</g>'},
    article:function(){return apple(40,70,C.fruit,18)+apple(84,70,'#d96a5a',18)+apple(128,70,'#e8b04a',18)+'<circle cx="84" cy="70" r="28" fill="none" stroke="'+C.fruit+'" stroke-width="4" stroke-dasharray="5 5"/><path d="M60 150C72 144 80 134 84 112" stroke="'+INK+'" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M60 150C72 144 80 134 84 112" stroke="'+C.skin+'" stroke-width="9" stroke-linecap="round" fill="none"/>'},
    be:function(){return person(52,80,1.7,C.lite)+person(112,96,1.3,C.peach)+txt(52,150,'am',24,{f:'#b85f1a'})+txt(112,150,'is',24,{f:'#b85f1a'})},
    thirds:function(){return person(50,76,1.6,C.peach)+'<path d="M84 100h8" stroke="'+INK+'" stroke-width="3"/>'+txt(84,150,'run',24)+txt(122,150,'s',30,{f:C.fruit})},
    verbform:function(){return '<path d="M120 80H44M62 56L38 80l24 24" fill="none" stroke="'+C.fruit+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'+txt(80,146,'go',26)+txt(80,174,'went',26,{f:'#b85f1a'})},
    basicverbs:function(){return '<g transform="translate(20 20) scale(1.7)">'+ICON.bricks()+'</g>'+txt(80,160,'make',26)},
    phrasal:function(){return '<g transform="translate(40 30) scale(1.2)">'+ICON.bulbOn()+'</g>'+txt(80,160,'turn on',24)},
    rhythm:function(){return '<circle cx="34" cy="62" r="6" fill="'+C.lite+'" stroke="'+INK+'" stroke-width="2"/><circle cx="80" cy="50" r="16" fill="'+C.fruit+'" '+ST+'/><circle cx="126" cy="62" r="6" fill="'+C.lite+'" stroke="'+INK+'" stroke-width="2"/>'+txt(34,120,'I',20,{w:600,f:'#5d6f66'})+txt(80,126,'WANT',30,{w:900})+txt(126,120,'it',20,{w:600,f:'#5d6f66'})}
  };
  function card(name){var f=CARD[name]||CARD.order;return G(f())}
  window.ETArt={render:render,card:card,esc:esc};
})();
