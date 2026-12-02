ET.topics.push({
  id:'3인칭 s',slug:'thirds',n:6,sub:'he runs',icon:'thirds',bg:'#fdf1de',
  stuck:'"그는 매일 달려요"를 말하려는데 run인지 runs인지 몰라 말이 흐려져요.',
  levels:{
    A:{
      scene:'"그녀는 차를 마셔요"라고 하려는데, drink인지 drinks인지 몰라서 끝을 흐리게 말했어요.',
      art:{type:'cards',label:'나·너·여럿은 그대로, 한 사람은 s',items:[
        {icon:'me',big:'I run',small:'나'},
        {icon:'personMany',big:'They run',small:'여럿'},
        {icon:'person1b',big:'He runs',small:'딱 한 사람',hl:1}]},
      caption:'나·너·여럿이면 그대로, 딱 한 사람(또는 하나)이면 끝에 s를 붙여요.',
      sentences:[
        {en:'He runs every day.',ko:'그는 매일 달려요.'},
        {en:'She drinks tea.',ko:'그녀는 차를 마셔요.'},
        {en:'My dad cooks dinner.',ko:'아버지는 저녁을 만들어요.'},
        {en:'Jina likes music.',ko:'지나는 음악을 좋아해요.'},
        {en:'The bus stops here.',ko:'버스는 여기서 서요.'}],
      games:[
        {t:'pick',q:'그녀는 차를 마셔요. She ___ tea.',opts:['drink','drinks'],a:1},
        {t:'pick',q:'저는 커피를 마셔요. I ___ coffee.',opts:['drink','drinks'],a:0},
        {t:'order',ko:'지나는 음악을 좋아해요.',words:['Jina','likes','music']},
        {t:'pick',q:'아버지는 저녁을 만들어요. My dad ___ dinner.',opts:['cook','cooks'],a:1}],
      aha:'딱 한 사람(나·너는 빼고)이 한다면 끝에 s를 붙여요.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 잊어버려요. 한국어는 누가 해도 "마셔요"처럼 끝이 그대로여서, 영어의 s가 낯설 수 있어요.'}
    }
  }
});
