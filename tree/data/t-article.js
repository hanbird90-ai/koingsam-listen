ET.topics.push({
  id:'관사',slug:'article',n:4,sub:'a와 the',icon:'article',bg:'#fdf1de',
  stuck:'"펜 하나 필요해요"와 "그 문 열어 주세요"를 말할 때 a를 쓸지 the를 쓸지 몰라요.',
  levels:{
    A:{
      scene:'"펜이 필요해요"라고 말하려는데 a를 붙일지 the를 붙일지 몰라서, 그냥 빼고 말해 버렸어요.',
      art:{type:'article'},
      caption:'여럿 중 아무거나면 a, 서로 아는 그것이면 the예요. 손가락으로 가리키는 그림을 떠올려요.',
      sentences:[
        {en:'I need a pen.',ko:'저는 펜이 하나 필요해요.'},
        {en:'I see a bird.',ko:'새 한 마리가 보여요.'},
        {en:'Open the door, please.',ko:'그 문 좀 열어 주세요.'},
        {en:'Give me the salt.',ko:'그 소금 좀 건네주세요.'},
        {en:'I have a question.',ko:'질문이 하나 있어요.'}],
      games:[
        {t:'pick',q:'아무 펜이나 하나면 돼요. I need ___ pen.',opts:['a','the'],a:0},
        {t:'pick',q:'방에 문이 하나 있고, 우리 둘 다 알아요. Open ___ door, please.',opts:['a','the'],a:1},
        {t:'order',ko:'질문이 하나 있어요.',words:['I','have','a','question']},
        {t:'pick',q:'식탁 위, 서로 아는 그 소금이에요. Give me ___ salt.',opts:['a','the'],a:1}],
      aha:'여럿 중 아무거나면 a, 서로 아는 그것이면 the.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 어려워해요. 한국어에는 a와 the처럼 단어 앞에 붙이는 작은 말이 없어서 그럴 수 있어요.'}
    }
  }
});
