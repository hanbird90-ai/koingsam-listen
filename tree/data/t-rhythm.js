ET.topics.push({
  id:'영어 박자',slug:'rhythm',n:10,sub:'힘주는 곳 찾기',icon:'rhythm',bg:'#fdf1de',
  stuck:'단어를 또박또박 말했는데 상대가 알아듣지 못했어요.',
  levels:{
    A:{
      scene:'아는 단어를 하나하나 또박또박 말했는데, 상대가 잘 알아듣지 못했어요. 박자가 달라서일 수 있어요.',
      art:{type:'beat',words:[['I',0],['want',1],['some',0],['coffee',1]]},
      caption:'큰 점이 있는 단어를 조금 더 크고 길게 말해요. 작은 점은 가볍게 지나가요.',
      sentences:[
        {en:'I want some coffee.',ko:'커피를 좀 마시고 싶어요.',beat:[['I',0],['want',1],['some',0],['coffee',1]]},
        {en:'Can you help me?',ko:'도와주실래요?',beat:[['Can',0],['you',0],['help',1],['me',0]]},
        {en:'Where is the station?',ko:'역이 어디예요?',beat:[['Where',1],['is',0],['the',0],['station',1]]},
        {en:'I like it a lot.',ko:'저는 그게 많이 좋아요.',beat:[['I',0],['like',1],['it',0],['a',0],['lot',1]]},
        {en:'See you tomorrow.',ko:'내일 봬요.',beat:[['See',1],['you',0],['tomorrow',1]]}],
      games:[
        {t:'pick',q:'"I want some coffee."에서 큰 점이 어울리는 두 단어는?',opts:['want, coffee','I, some','some, coffee'],a:0},
        {t:'pick',q:'"Can you help me?"에서 힘줄 단어는?',opts:['Can','help','me'],a:1},
        {t:'order',ko:'내일 봬요.',words:['See','you','tomorrow']},
        {t:'pick',q:'"I like it a lot."에서 큰 점이 어울리는 두 단어는?',opts:['like, lot','I, it','it, a'],a:0}],
      aha:'영어는 힘주는 단어만 크게, 나머지는 가볍게. 이게 영어의 박자예요.',
      reason:{kind:'학교에서 배운 적이 없어서',text:'많은 분이 모든 단어를 똑같은 힘으로 읽도록 배웠을 수 있어요. 힘주는 곳이 따로 있다는 건 배울 기회가 적었을 수 있어요.'}
    }
  }
});
