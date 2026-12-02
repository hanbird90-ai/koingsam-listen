ET.topics.push({
  id:'구동사',slug:'phrasal',n:9,sub:'turn on, sit down',icon:'phrasal',bg:'#e3efe7',
  stuck:'"불 좀 켜 주세요"를 말하려는데 turn 뒤에 무엇을 붙일지 몰라요.',
  levels:{
    A:{
      scene:'"불 좀 켜 주세요"라고 하려는데 turn만 말하고 멈췄어요. 뒤에 무엇을 붙여야 할지 몰랐어요.',
      art:{type:'cards',label:'뒤의 작은 말이 방향을 정해요',items:[
        {icon:'bulbOn',big:'turn on',small:'켜요'},
        {icon:'bulbOff',big:'turn off',small:'꺼요'},
        {icon:'arrowDown',big:'sit down',small:'앉아요'},
        {icon:'arrowUp',big:'stand up',small:'일어서요'}]},
      caption:'첫 단어 뒤의 작은 말(on, off, up, down)이 방향을 알려 줘요. 한 팀으로 기억해요.',
      sentences:[
        {en:'Turn on the light.',ko:'불을 켜 주세요.'},
        {en:'Sit down, please.',ko:'앉으세요.'},
        {en:'Stand up, please.',ko:'일어나 주세요.'},
        {en:'Come in, please.',ko:'들어오세요.'},
        {en:'Put on your coat.',ko:'외투를 입으세요.'}],
      games:[
        {t:'pick',q:'불을 꺼요. Turn ___ the light.',opts:['on','off','up'],a:1},
        {t:'pick',q:'앉으세요. Sit ___, please.',opts:['up','down','on'],a:1},
        {t:'order',ko:'외투를 입으세요.',words:['Put','on','your','coat']},
        {t:'pick',q:'일어나 주세요. Stand ___, please.',opts:['up','down','off'],a:0}],
      aha:'뒤의 작은 말이 방향을 정해요. 둘이 한 팀이에요.',
      reason:{kind:'학교에서 배운 적이 없어서',text:'많은 분이 단어를 하나씩 배워서, 두 단어가 한 팀이라는 걸 따로 배운 적이 적을 수 있어요.'}
    }
  }
});
