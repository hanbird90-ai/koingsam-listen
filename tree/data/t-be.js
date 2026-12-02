ET.topics.push({
  id:'be동사',slug:'be',n:5,sub:'I am, You are',icon:'be',bg:'#e3efe7',
  stuck:'"저는 피곤해요"를 말하려는데 am, is, are 중 무엇을 써야 할지 몰라요.',
  levels:{
    A:{
      scene:'"저는 피곤해요"라고 말하고 싶은데, am인지 is인지 are인지 몰라서 입이 멈췄어요.',
      art:{type:'cards',label:'사람에 따라 짝이 정해진 말',items:[
        {icon:'me',big:'I am',small:'나'},
        {icon:'person1',big:'You are',small:'너'},
        {icon:'person1b',big:'She is',small:'한 사람',hl:1},
        {icon:'personMany',big:'We are',small:'여럿'}]},
      caption:'나는 am, 너는 are, 한 사람은 is, 여럿은 are. 짝이 정해져 있어요.',
      sentences:[
        {en:'I am tired.',ko:'저는 피곤해요.'},
        {en:'You are kind.',ko:'당신은 친절해요.'},
        {en:'She is my sister.',ko:'그녀는 제 여동생이에요.'},
        {en:'We are at home.',ko:'우리는 집에 있어요.'},
        {en:'They are happy.',ko:'그들은 기뻐해요.'}],
      games:[
        {t:'pick',q:'저는 피곤해요. I ___ tired.',opts:['am','is','are'],a:0},
        {t:'pick',q:'당신은 친절해요. You ___ kind.',opts:['am','is','are'],a:2},
        {t:'order',ko:'그녀는 제 여동생이에요.',words:['She','is','my','sister']},
        {t:'pick',q:'우리는 집에 있어요. We ___ at home.',opts:['am','is','are'],a:2}],
      aha:'나는 am, 너는 are, 한 사람은 is, 여럿은 are.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 헷갈려해요. 한국어의 "~예요"는 누가 말해도 모양이 같아서, 사람마다 바뀌는 게 낯설 수 있어요.'}
    }
  }
});
