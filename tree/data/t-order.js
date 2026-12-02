ET.topics.push({
  id:'어순',slug:'order',n:1,sub:'앞에서부터 쌓아요',icon:'order',bg:'#e3efe7',
  stuck:'"저는 커피를 마셔요"를 영어로 하려는데, 어디서부터 말할지 몰라 멈췄어요.',
  levels:{
    A:{
      scene:'식당에서 "저는 커피를 마셔요"라고 말하고 싶었어요. 아는 단어는 다 있는데, 무엇부터 말해야 할지 몰라 멈췄어요.',
      art:{type:'blocks',label:'한국어는 한다가 맨 끝, 영어는 두 번째',rows:[
        {tag:'한국어',parts:[['나는','who'],['커피를','what'],['마셔요','do']]},
        {tag:'영어',parts:[['I','who'],['drink','do'],['coffee','what']]}]},
      caption:'한국어는 "한다"가 맨 끝이에요. 영어는 "누가" 다음, 두 번째에 와요.',
      sentences:[
        {en:'I drink coffee.',ko:'저는 커피를 마셔요.'},
        {en:'I like tea.',ko:'저는 차를 좋아해요.'},
        {en:'We eat lunch.',ko:'우리는 점심을 먹어요.'},
        {en:'You open the door.',ko:'당신은 문을 열어요.'},
        {en:'They read books.',ko:'그들은 책을 읽어요.'}],
      games:[
        {t:'order',ko:'저는 커피를 마셔요.',words:['I','drink','coffee']},
        {t:'pick',q:'"I like tea."에서 "한다"에 해당하는 말은 어느 것일까요?',opts:['I','like','tea'],a:1},
        {t:'order',ko:'우리는 점심을 먹어요.',words:['We','eat','lunch']},
        {t:'pick',q:'어느 문장이 "누가 → 한다 → 무엇을" 순서일까요?',opts:['I coffee drink.','I drink coffee.','Drink I coffee.'],a:1}],
      aha:'영어는 "누가 → 한다 → 무엇을" 순서예요. 한다는 두 번째!',
      reason:{kind:'한국어에 없어서',text:'많은 분이 이 순서를 어려워해요. 한국어는 "한다"가 맨 끝에 오는 말이라서 그럴 수 있어요.'}
    },
    B:{
      scene:'친구에게 "민수와 지나가 시장에서 사과를 사요"처럼 길게 말하고 싶은데, 말이 길어지니 순서가 뒤엉켰어요.',
      art:{type:'blocks',label:'긴 문장도 같은 순서',rows:[
        {tag:'한국어',parts:[['민수와 지나는','who'],['시장에서','extra'],['사과를','what'],['사요','do']]},
        {tag:'영어',parts:[['Minsu and Jina','who'],['buy','do'],['apples','what'],['at the market','extra']]}]},
      caption:'문장이 길어져도 앞부분은 그대로예요. "어디서·언제"는 맨 뒤에 붙여요.',
      sentences:[
        {en:'Minsu and Jina buy apples at the market.',ko:'민수와 지나는 시장에서 사과를 사요.'},
        {en:'My friends and I drink coffee here.',ko:'친구들과 저는 여기서 커피를 마셔요.'},
        {en:'Jina and Minsu eat lunch at noon.',ko:'지나와 민수는 정오에 점심을 먹어요.'},
        {en:'We open the window every morning.',ko:'우리는 매일 아침 창문을 열어요.'}],
      games:[
        {t:'order',ko:'민수와 지나는 시장에서 사과를 사요.',words:['Minsu','and','Jina','buy','apples','at','the','market']},
        {t:'pick',q:'"우리는 매일 아침 창문을 열어요."에 맞는 문장은?',opts:['We open the window every morning.','We every morning open the window.','Open we the window every morning.'],a:0},
        {t:'order',ko:'친구들과 저는 여기서 커피를 마셔요.',words:['My','friends','and','I','drink','coffee','here']}],
      aha:'짧은 문장 뒤에 "어디서, 언제"를 붙이면 길어져요. 앞부분 순서는 그대로예요.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 "어디서·언제"를 앞에 넣고 싶어 해요. 한국어에서는 그 말이 앞쪽에 오는 일이 많아서 그럴 수 있어요.'}
    },
    C:{
      scene:'한 문장을 말하고 나서 다음 문장이 바로 나오지 않아 멈췄어요. 같은 순서로 한 번 더 말하면 돼요.',
      art:{type:'blocks',label:'두 문장도 같은 순서',rows:[
        {tag:'첫 문장',parts:[['We','who'],['open','do'],['the window','what']]},
        {tag:'다음 문장',parts:[['We','who'],['drink','do'],['coffee','what'],['here','extra']]}]},
      caption:'두 문장 모두 "누가 → 한다 → 무엇을"이에요. 틀에 단어만 바꿔 끼우면 돼요.',
      sets:[
        {en:['We open the window.','We drink coffee here.'],ko:'우리는 창문을 열어요. 우리는 여기서 커피를 마셔요.'},
        {en:['They eat lunch.','They read books after lunch.'],ko:'그들은 점심을 먹어요. 그들은 점심 후에 책을 읽어요.'}],
      school:{term:'주어-동사-목적어(SVO)',text:'영어의 "누가 → 한다 → 무엇을" 순서를 학교에서는 "주어-동사-목적어"라고 해요. 한국어는 "주어-목적어-동사" 순서예요. 이름은 몰라도 말하는 데는 문제없어요.'},
      aha:'한 문장을 말하고, 같은 틀로 한 문장 더. 두 문장이면 대화가 이어져요.'
    }
  }
});
