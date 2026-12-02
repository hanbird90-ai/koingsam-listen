ET.topics.push({
  id:'동사 변형',slug:'verbform',n:7,sub:'go와 went',icon:'verbform',bg:'#e3efe7',
  stuck:'"어제 집에 갔어요"를 말하려는데 go가 어떻게 바뀌는지 몰라요.',
  levels:{
    A:{
      scene:'"어제 집에 갔어요"라고 하고 싶은데, go를 그냥 말하면 될지 바꿔야 할지 몰라 멈췄어요.',
      art:{type:'cards',label:'지난 일이면 모양이 바뀌는 말',items:[
        {icon:'arrowBack',big:'go → went',small:'가요 → 갔어요'},
        {icon:'arrowBack',big:'eat → ate',small:'먹어요 → 먹었어요'},
        {icon:'arrowBack',big:'come → came',small:'와요 → 왔어요'},
        {icon:'arrowBack',big:'see → saw',small:'봐요 → 봤어요'}]},
      caption:'지난 일을 말할 때 모양이 바뀌는 말이 있어요. 자주 쓰는 몇 개만 알아도 충분해요.',
      sentences:[
        {en:'I went home.',ko:'저는 집에 갔어요.'},
        {en:'We ate lunch.',ko:'우리는 점심을 먹었어요.'},
        {en:'She came early.',ko:'그녀는 일찍 왔어요.'},
        {en:'I saw a bird.',ko:'저는 새를 봤어요.'},
        {en:'They went out.',ko:'그들은 나갔어요.'}],
      games:[
        {t:'pick',q:'어제 집에 갔어요. Yesterday I ___ home.',opts:['go','went'],a:1},
        {t:'pick',q:'오늘 집에 가요. Today I ___ home.',opts:['go','went'],a:0},
        {t:'order',ko:'우리는 점심을 먹었어요.',words:['We','ate','lunch']},
        {t:'pick',q:'"먹었어요"는 어느 쪽일까요? I ___ lunch yesterday.',opts:['eat','ate'],a:1}],
      aha:'지난 일이면 모양이 바뀌는 말이 있어요. 하나씩 만나 보면 돼요.',
      reason:{kind:'영어 안에도 예외가 있어서',text:'많은 분이 어려워해요. 영어에도 규칙대로 바뀌지 않는 말이 있어서 그럴 수 있어요.'}
    }
  }
});
