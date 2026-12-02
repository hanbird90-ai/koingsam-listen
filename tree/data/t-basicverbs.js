ET.topics.push({
  id:'기본동사',slug:'basicverbs',n:8,sub:'get, take, make',icon:'basicverbs',bg:'#fdf1de',
  stuck:'"선물을 받았어요", "버스를 타요", "차를 만들어요"가 한 단어씩 안 나와요.',
  levels:{
    A:{
      scene:'"차를 만들어요", "버스를 타요"를 말하려는데, 쉬운 단어 get, take, make 중 무엇인지 몰라 멈췄어요.',
      art:{type:'cards',label:'get은 나에게 오고, take는 가져가고, make는 만들어요',items:[
        {icon:'giftIn',big:'get',small:'내게 와요(받다)'},
        {icon:'bagTake',big:'take',small:'가져가요(타다)'},
        {icon:'bricks',big:'make',small:'만들어요',hl:1}]},
      caption:'get은 내게 오는 것, take는 내가 가져가는 것, make는 새로 만드는 것이에요.',
      sentences:[
        {en:'I get a gift.',ko:'저는 선물을 받아요.'},
        {en:'Take the bus.',ko:'버스를 타세요.'},
        {en:'I make tea.',ko:'저는 차를 만들어요.'},
        {en:'Take a break.',ko:'좀 쉬세요.'},
        {en:"Let's make a plan.",ko:'계획을 세워 봐요.'}],
      games:[
        {t:'pick',q:'저는 차를 만들어요. I ___ tea.',opts:['get','take','make'],a:2},
        {t:'pick',q:'버스를 타세요. ___ the bus.',opts:['Get','Take','Make'],a:1},
        {t:'pick',q:'저는 선물을 받아요. I ___ a gift.',opts:['get','take','make'],a:0},
        {t:'order',ko:'좀 쉬세요.',words:['Take','a','break']}],
      aha:'get은 받는 것, take는 가져가는 것, make는 만드는 것. 쉬운 세 단어로 많이 말해요.',
      reason:{kind:'영어 안에도 예외가 있어서',text:'많은 분이 어려워해요. 같은 단어가 상황마다 다르게 쓰여서 한 가지 뜻으로만 외우면 헷갈릴 수 있어요.'}
    }
  }
});
