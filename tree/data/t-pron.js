/* 발음 새 주제 6개(새싹 A, 줄기 A1 두 단계). 입모양은 직접 그린 옆모습 그림이고 주황색이 소리가 바뀌는 곳. 영어 옆에 한글 발음 표기는 쓰지 않는다.
   단계: A 그 소리가 들어간 짧은 문장 / A1 비슷한 소리와 한 문장 안에서 구별하기 */
(function(){
var R1='학교에서 배운 적이 없어서',R2='한국어에 없어서';
ET.addTopic({
  id:'f·v',slug:'fv',n:11,section:'sound',sub:'윗니와 아랫입술',icon:'m:f',bg:'#fdf1de',
  stuck:'five와 hive처럼 f와 v가 들어간 말을 하면 입술이 어색해요.',
  reason:{kind:R2,text:'많은 분이 f와 v를 어려워해요. 한국어에는 윗니가 아랫입술에 닿는 소리가 없어서 그럴 수 있어요.'},
  lv:{
    A:{sc:'five를 말했는데 상대가 "파이브?"라고 되물었어요. 두 입술을 붙여 버렸던 거예요.',
      art:{type:'mouth',items:[{kind:'f',label:'f',note:'윗니로 아랫입술을 살짝 물어요'},{kind:'v',label:'v',note:'같은 모양에 목소리를 더해요'}]},
      cp:'윗니로 아랫입술을 살짝 물어요. 숨만 내보내면 f, 목소리를 더하면 v예요. (한국어 "ㅍ"은 두 입술이 만나요.)',
      s:[['I have five fans.','저는 선풍기가 다섯 대 있어요.'],['Five fish, please.','생선 다섯 마리 주세요.'],['I love fresh fruit.','저는 신선한 과일이 좋아요.'],['We have a van.','우리는 승합차가 있어요.'],['Very fine, thank you.','아주 좋아요, 고마워요.']],
      g:[['p','윗니로 아랫입술을 살짝 무는 소리는?',['f','p','m'],0],['o',0],['p','f를 낼 때 입술은?',['두 입술을 붙여요','윗니로 아랫입술을 물어요','혀를 이 사이에 내요'],1],['o',4]],
      a:'f와 v는 윗니가 아랫입술에 닿는 소리예요. 두 입술을 붙이지 않아요.'},
    A1:{sc:'five fans와 very fine처럼 f와 v가 함께 나오니, 어느 것이 어느 소리인지 헷갈렸어요.',
      art:{type:'mouth',items:[{kind:'f',label:'f',note:'숨만'},{kind:'v',label:'v',note:'목소리도'}]},
      cp:'같은 입모양에서 목소리가 없으면 f, 있으면 v예요. 목에 손을 대면 v는 울려요.',
      s:[['We have five fans and five vans.','우리는 선풍기 다섯 대와 승합차 다섯 대가 있어요.'],['Very fresh fruit is fine.','아주 신선한 과일이면 좋아요.'],['I love five very fine fish.','저는 아주 좋은 생선 다섯 마리를 좋아해요.'],['My friends have five fans.','제 친구들은 선풍기가 다섯 대 있어요.'],['The four of us love food.','우리 넷은 음식을 좋아해요.']],
      g:[['p','f와 v의 다른 점은?',['v는 목소리가 울려요','f는 목소리가 울려요','둘 다 같아요'],0],['o',3],['p','목에 손을 대면 울리는 소리는?',['f','v'],1],['o',1]],
      a:'f는 숨만, v는 목소리도. 입모양은 같아요.'}
  }
});
ET.addTopic({
  id:'th',slug:'th',n:12,section:'sound',sub:'혀를 이 사이에',icon:'m:th',bg:'#e3efe7',
  stuck:'think나 this에서 th가 나오면 혀를 어디에 둘지 몰라 다른 소리가 나와요.',
  reason:{kind:R2,text:'많은 분이 th를 어려워해요. 한국어에는 혀를 이 사이에 내는 소리가 없어서 그럴 수 있어요.'},
  lv:{
    A:{sc:'thank you가 상대에게는 다른 말로 들렸다고 해요. 혀를 입 안쪽에 둔 채 말했던 거예요.',
      art:{type:'mouth',items:[{kind:'th',label:'th',note:'혀끝을 이 사이에 살짝 내요'}]},
      cp:'혀끝을 윗니와 아랫니 사이에 살짝 내밀어요. 그 틈으로 바람을 내보내요. (한국어 "ㅅ"은 혀가 입 안에 있어요.)',
      s:[['I think so.','저는 그렇게 생각해요.'],['Thank you both.','두 분 모두 고마워요.'],['This is my mother.','이분은 제 어머니예요.'],['That is my brother.','저분은 제 남동생이에요.'],['I need three things.','저는 세 가지가 필요해요.']],
      g:[['p','th를 낼 때 혀끝은 어디에 있을까요?',['이 사이','입 천장 안쪽','아랫입술 안'],0],['o',0],['p','"think"의 첫 소리는 어떻게 낼까요?',['혀끝을 이 사이에 살짝 내요','두 입술을 붙여요'],0],['o',3]],
      a:'th는 혀끝을 이 사이에 살짝 내는 소리예요. 숨어 있지 말고 나와요.'},
    A1:{sc:'thank와 this가 한 문장에 나오니, 둘이 같은 소리인지 달라서 더 어려웠어요.',
      art:{type:'mouth',items:[{kind:'th',label:'th',note:'think: 숨만'},{kind:'th',label:'th',note:'this: 목소리도'}]},
      cp:'입모양은 같아요. think처럼 숨만 내거나, this처럼 목소리를 더하는 차이만 있어요.',
      s:[['Thank you for this gift.','이 선물 고마워요.'],['My brother thinks this is nice.','제 남동생은 이것이 좋다고 생각해요.'],['They think the weather is nice.','그들은 날씨가 좋다고 생각해요.'],['The three of us thank them.','우리 셋은 그들에게 고마워해요.'],['My mother and father are there.','제 어머니와 아버지가 거기 계세요.']],
      g:[['o',0],['p','think와 this의 입모양은?',['같아요. 목소리만 달라요','완전히 달라요'],0],['o',4],['p','th에서 혀끝은?',['이 사이에 살짝','입 안쪽 깊이'],0]],
      a:'입모양은 하나, 목소리는 있거나 없거나. 혀끝은 항상 이 사이예요.'}
  }
});
ET.addTopic({
  id:'r·l',slug:'rl',n:13,section:'sound',sub:'혀의 위치',icon:'m:r',bg:'#fdf1de',
  stuck:'right와 light, rice와 lice처럼 r과 l이 구별되지 않는다고 해요.',
  reason:{kind:R2,text:'많은 분이 r과 l을 헷갈려해요. 한국어의 "ㄹ"은 한 가지 소리라서 둘이 같게 느껴질 수 있어요.'},
  lv:{
    A:{sc:'right를 말했는데 light로 알아들었어요. 혀가 어디에 있었는지 몰랐어요.',
      art:{type:'mouth',items:[{kind:'r',label:'r',note:'혀끝이 어디에도 닿지 않아요'},{kind:'l',label:'l',note:'혀끝이 윗잇몸에 닿아요'}]},
      cp:'l은 혀끝이 윗니 뒤 잇몸에 닿아요. r은 혀를 뒤로 말아 올리고 어디에도 닿지 않아요.',
      s:[['Right or left?','오른쪽이에요, 왼쪽이에요?'],['Read the letter.','편지를 읽으세요.'],['Look at the lake.','호수를 보세요.'],['I like lemon rice.','저는 레몬 밥이 좋아요.'],['A long road.','긴 길이에요.']],
      g:[['p','혀끝이 윗잇몸에 닿는 소리는?',['l','r'],0],['o',1],['p','r을 낼 때 혀끝은?',['어디에도 닿지 않아요','윗잇몸에 닿아요'],0],['o',2]],
      a:'l은 혀끝이 닿고, r은 닿지 않아요. 이것만 기억하면 돼요.'},
    A1:{sc:'right와 left가 한 문장에 나오니, r과 l의 혀 위치를 바꾸느라 말이 꼬였어요.',
      art:{type:'mouth',items:[{kind:'l',label:'l',note:'닿아요'},{kind:'r',label:'r',note:'안 닿아요'}]},
      cp:'l에서는 혀끝을 윗잇몸에 대고, r에서는 혀를 말아 띄워요. 천천히 번갈아 해 봐요.',
      s:[['Turn left at the red light.','빨간 불에서 왼쪽으로 도세요.'],['Please read the long letter.','긴 편지를 읽어 주세요.'],['I really like rice and lemon.','저는 밥과 레몬을 정말 좋아해요.'],['The river is really long.','그 강은 정말 길어요.'],['Turn right at the library.','도서관에서 오른쪽으로 도세요.']],
      g:[['o',0],['p','"Turn left"의 l은 혀끝이?',['윗잇몸에 닿아요','어디에도 닿지 않아요'],0],['o',4],['p','"right"의 r은 혀끝이?',['어디에도 닿지 않아요','윗잇몸에 닿아요'],0]],
      a:'닿으면 l, 안 닿으면 r. 번갈아 연습하면 입이 기억해요.'}
  }
});
ET.addTopic({
  id:'짧은 모음·긴 모음',slug:'vowel',n:14,section:'sound',sub:'ship과 sheep',icon:'m:sheep',bg:'#e3efe7',
  stuck:'ship과 sheep, fill과 feel이 똑같이 들린다고 해요.',
  reason:{kind:R2,text:'많은 분이 둘을 같은 소리로 말해요. 한국어에는 입을 크게 벌리는지만 다른 짧은 소리와 긴 소리의 구별이 없어서 그럴 수 있어요.'},
  lv:{
    A:{sc:'I see a ship과 I see a sheep이 같게 들려서 양을 배라고 말해 버렸어요.',
      art:{type:'mouth',items:[{kind:'ship',label:'ship',note:'입 힘을 빼고 짧게'},{kind:'sheep',label:'sheep',note:'입꼬리를 옆으로 길게'}]},
      cp:'ship은 입에 힘을 빼고 짧게, sheep은 입꼬리를 옆으로 당기고 길게 말해요. (한국어 "ㅣ" 하나로 두 소리를 다 말하기 쉬워요.)',
      s:[['I see a ship.','저는 배가 보여요.'],['I see a sheep.','저는 양이 보여요.'],['Fill the cup.','컵을 채우세요.'],['Feel the heat.','열기를 느껴 보세요.'],['Is it big?','그거 커요?']],
      g:[['p','입꼬리를 옆으로 당기고 길게 말하는 쪽은?',['sheep','ship'],0],['o',1],['p','입에 힘을 빼고 짧게 말하는 쪽은?',['ship','sheep'],0],['o',3]],
      a:'짧게는 ship, 길고 입꼬리를 당기면 sheep. 길이와 입모양이 달라요.'},
    A1:{sc:'한 문장에 ship과 sheep이 함께 나오니, 어느 쪽이 길고 어느 쪽이 짧은지 헷갈렸어요.',
      art:{type:'mouth',items:[{kind:'ship',label:'짧게',note:'ship, fill'},{kind:'sheep',label:'길게',note:'sheep, feel'}]},
      cp:'짧은 소리는 입 힘을 빼고, 긴 소리는 입꼬리를 당겨요. 길이가 의미를 정해요.',
      s:[['Please sit on this seat.','이 자리에 앉아 주세요.'],['The sheep is on the ship.','양이 배 위에 있어요.'],['I will fill it with milk.','제가 우유로 채울게요.'],['Feel the heat in this room.','이 방의 열기를 느껴 보세요.'],['We eat fish and fill the cup.','우리는 생선을 먹고 컵을 채워요.']],
      g:[['o',1],['p','"seat"의 모음은?',['길게, 입꼬리를 당겨요','짧게, 힘을 빼요'],0],['o',0],['p','"fill"의 모음은?',['짧게, 힘을 빼요','길게, 입꼬리를 당겨요'],0]],
      a:'길고 입꼬리를 당기면 긴 소리, 짧고 힘을 빼면 짧은 소리예요.'}
  }
});
ET.addTopic({
  id:'끝소리',slug:'final',n:15,section:'sound',sub:'끝까지 닫아요',icon:'m:final',bg:'#fdf1de',
  stuck:'cup이나 hat 같은 말의 끝이 흐려져서 cut이나 had로 들렸다고 해요.',
  reason:{kind:R1,text:'많은 분이 말끝을 흐리게 말해요. 영어는 끝소리가 뜻을 정하는 일이 많은데, 이를 따로 배운 적이 적을 수 있어요.'},
  lv:{
    A:{sc:'Put on a hat이라고 했는데 끝이 흐려져서 상대가 한 번 더 물었어요.',
      art:{type:'mouth',items:[{kind:'final',label:'p',note:'입을 닫아 끝을 마무리해요'}]},
      cp:'p, t, k로 끝나는 말은 입을 확실히 닫고 마무리해요. 한국어 받침(ㅂ, ㄷ, ㄱ)처럼 끝에서 닫아요. 모음을 덧붙이지 않아요.',
      s:[['Put on a hat.','모자를 쓰세요.'],['I need a cup.','저는 컵이 필요해요.'],['Look at the book.','그 책을 보세요.'],['Please stop here.','여기서 멈춰 주세요.'],['Take a seat.','자리에 앉으세요.']],
      g:[['p','cup의 끝소리 p를 낼 때 입은?',['입술을 닫아 마무리해요','입을 벌린 채 소리를 늘려요'],0],['o',0],['p','hat의 끝에서 해야 할 일은?',['끝을 닫고 마무리해요','끝에 모음을 붙여요'],0],['o',3]],
      a:'말끝은 흐리지 말고 닫아요. 받침처럼 끝을 마무리하면 알아듣기 쉬워요.'},
    A1:{sc:'문장 중간의 단어 끝도 닫아야 하는지 몰라서, 한 문장에서 끝소리가 자꾸 사라졌어요.',
      art:{type:'mouth',items:[{kind:'final',label:'t · p · k',note:'단어 끝을 닫아요'}]},
      cp:'문장 속에서도 단어 끝을 닫아 주세요. 다음 단어로 넘어갈 때 한 번씩만 닫아도 충분해요.',
      s:[['I need a bag and a hat.','저는 가방과 모자가 필요해요.'],['Please put the cup on the desk.','컵을 책상 위에 놓아 주세요.'],['Stop at the next bus stop.','다음 버스 정류장에서 멈추세요.'],['Take a seat and look at me.','앉아서 저를 보세요.'],['I like this book a lot.','저는 이 책이 아주 좋아요.']],
      g:[['o',0],['p','단어 끝의 t를 낼 때 알맞은 것은?',['혀끝을 닫아 마무리해요','소리를 늘려요'],0],['o',2],['p','끝소리를 마무리하면 좋은 점은?',['상대가 알아듣기 쉬워져요','말이 더 느려져요'],0]],
      a:'단어 끝을 한 번씩 닫아 주면 문장이 또렷해져요.'}
  }
});
ET.addTopic({
  id:'ㅡ 빼기',slug:'cluster',n:16,section:'sound',sub:'자음끼리 붙여요',icon:'m:cluster',bg:'#e3efe7',
  stuck:'strike, street처럼 자음이 붙는 말에 저도 모르게 "ㅡ" 소리를 끼워 넣게 돼요.',
  reason:{kind:R2,text:'많은 분이 자음 사이에 모음을 끼워 넣어요. 한국어는 자음끼리 바로 붙지 않아서 그럴 수 있어요.'},
  lv:{
    A:{sc:'street를 말했는데 말이 길어져서 상대가 다른 단어로 알아들었어요. 자음 사이에 소리를 끼웠던 거예요.',
      art:{type:'mouth',items:[{kind:'cluster',label:'s·t·r',note:'자음끼리 바로 붙여요'}]},
      cp:'s-t-r처럼 자음이 이어질 때 사이에 모음을 끼우지 않아요. 혀가 s에서 t, r로 바로 움직여요. (한국어 말버릇으로는 자음 사이에 "ㅡ"를 끼우기 쉬워요.)',
      s:[['Stop at school.','학교에서 멈추세요.'],['I like spring.','저는 봄이 좋아요.'],['Look at the street.','길을 보세요.'],['The street is small.','그 길은 좁아요.'],['A strong stone.','단단한 돌이에요.']],
      g:[['p','street를 말할 때 s와 t 사이에?',['모음을 끼우지 않아요','"ㅡ" 소리를 넣어요'],0],['o',0],['p','자음이 붙는 말을 잘 말하는 방법은?',['자음끼리 바로 이어요','자음마다 모음을 붙여요'],0],['o',2]],
      a:'자음끼리는 바로 붙여요. 사이에 모음을 끼우지 않아도 돼요.'},
    A1:{sc:'spring에서는 자음이 세 개나 붙어서, 한 문장 안에서 더 자주 모음을 끼워 넣었어요.',
      art:{type:'mouth',items:[{kind:'cluster',label:'s·p·r',note:'세 자음도 바로'}]},
      cp:'자음이 세 개 붙어도 같아요. 천천히 시작해서 빠르게, 사이를 비우지 않고 이어요.',
      s:[['Stop at the next street.','다음 길에서 멈추세요.'],['We walk to school in spring.','우리는 봄에 학교에 걸어가요.'],['The street is full of strong smells.','그 길은 강한 냄새로 가득해요.'],['I spend spring in a small town.','저는 작은 마을에서 봄을 보내요.'],['They stop and look at the stone.','그들은 멈춰서 돌을 봐요.']],
      g:[['o',0],['p','자음이 세 개 붙은 말은?',['spring','small','stop'],0],['o',1],['p','spring을 말할 때 알맞은 것은?',['자음 사이를 비우지 않고 이어요','자음마다 모음을 넣어요'],0]],
      a:'자음이 몇 개든 사이를 비우지 말고 이어요. 천천히부터 시작해도 돼요.'}
  }
});
})();
