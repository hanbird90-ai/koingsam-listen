ET.topics.push({
  id:'연음',slug:'linking',n:2,sub:'붙여서 지나가요',icon:'linking',bg:'#e3efe7',
  stuck:'아는 단어인데 상대가 말하면 못 알아듣겠어요. 단어가 붙어서 지나가요.',
  levels:{
    A:{
      scene:'영어를 들으면 단어들이 한 덩어리로 붙어서 휙 지나가 버려요. 글로 보면 아는 말인데 들으면 모르겠어요.',
      art:{type:'link',words:['Turn','it','off'],links:[1,1]},
      caption:'단어 사이가 이어지는 곳을 주황 선으로 표시했어요. 글자는 따로여도 입에서는 한 덩어리로 흘러요.',
      sentences:[
        {en:'Turn it off.',ko:'그것을 꺼요.',link:{words:['Turn','it','off'],links:[1,1]}},
        {en:'Put it on.',ko:'그것을 입어요.',link:{words:['Put','it','on'],links:[1,1]}},
        {en:'Not at all.',ko:'전혀 아니에요.',link:{words:['Not','at','all'],links:[1,1]}},
        {en:'Come on in.',ko:'어서 들어오세요.',link:{words:['Come','on','in'],links:[1,1]}},
        {en:'I like it a lot.',ko:'저는 그게 많이 좋아요.',link:{words:['I','like','it','a','lot'],links:[0,1,1,0]}}],
      games:[
        {t:'order',ko:'그것을 꺼요.',words:['Turn','it','off']},
        {t:'order',ko:'그것을 입어요.',words:['Put','it','on']},
        {t:'pick',q:'"Not at all."에서 이어서 말하기 쉬운 곳은 어디일까요?',opts:['Not 과 at 사이','at 과 all 사이','두 곳 모두'],a:2},
        {t:'pick',q:'"Come on in."은 어떻게 말하면 편할까요?',opts:['한 덩어리로 이어서','한 단어씩 뚝뚝 끊어서'],a:0}],
      aha:'아는 단어가 안 들리는 건 귀가 약해서가 아니에요. 단어가 이어져서 모양이 달라 보일 뿐이에요.',
      reason:{kind:'학교에서 배운 적이 없어서',text:'많은 분이 단어를 하나씩 끊어서 배웠을 수 있어요. 이어서 말하는 법은 따로 배울 기회가 적었을 수 있어요.'}
    }
  }
});
