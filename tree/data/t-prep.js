ET.topics.push({
  id:'전치사',slug:'prep',n:3,sub:'in, on, at',icon:'prep',bg:'#e3efe7',
  stuck:'"책이 탁자 위에 있어요"를 말하려는데 in, on, at 중 무엇을 써야 할지 몰라요.',
  levels:{
    A:{
      scene:'"열쇠는 가방 안에 있어요"라고 말하려는데, in인지 on인지 at인지 몰라서 말을 못 했어요.',
      art:{type:'prep',which:'all'},
      caption:'in은 상자 속, on은 탁자 위, at은 지도의 한 점이에요. 그림으로 기억해요.',
      sentences:[
        {en:"It's in the box.",ko:'그것은 상자 안에 있어요.'},
        {en:"It's on the table.",ko:'그것은 탁자 위에 있어요.'},
        {en:"I'm at the station.",ko:'저는 역에 있어요.'},
        {en:"It's in my bag.",ko:'그것은 제 가방 안에 있어요.'},
        {en:"I'm at home.",ko:'저는 집에 있어요.'}],
      games:[
        {t:'pick',q:'공이 상자 속에 있어요. It\'s ___ the box.',opts:['in','on','at'],a:0},
        {t:'pick',q:'책이 탁자 위에 있어요. It\'s ___ the table.',opts:['in','on','at'],a:1},
        {t:'pick',q:'저는 지도에서 "역"이라는 한 점에 있어요. I\'m ___ the station.',opts:['in','on','at'],a:2},
        {t:'order',ko:'저는 집에 있어요.',words:["I'm",'at','home']}],
      aha:'in은 속, on은 위, at은 한 점. 그림으로 기억해요.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 헷갈려해요. 한국어에서는 "에" 하나가 세 가지를 모두 맡는 일이 많아서 그럴 수 있어요.'}
    },
    B:{
      scene:'"제 전화기는 빨간 가방 안에 있어요", "월요일 7시에 만나요"처럼 길게 말하려니 in·on·at가 또 꼬였어요.',
      art:{type:'prep',which:'time'},
      caption:'시간에서도 같아요. at은 한 시각, on은 날짜·요일, in은 긴 때(달·해)예요.',
      sentences:[
        {en:'My phone is in the red bag.',ko:'제 전화기는 빨간 가방 안에 있어요.'},
        {en:'The book is on the kitchen table.',ko:'책은 부엌 탁자 위에 있어요.'},
        {en:'We meet at seven on Monday.',ko:'우리는 월요일 7시에 만나요.'},
        {en:'I wake up in the morning.',ko:'저는 아침에 일어나요.'}],
      games:[
        {t:'pick',q:'My phone is ___ the red bag.',opts:['in','on','at'],a:0},
        {t:'pick',q:'We meet ___ seven. (7시, 한 시각)',opts:['in','on','at'],a:2},
        {t:'order',ko:'책은 부엌 탁자 위에 있어요.',words:['The','book','is','on','the','kitchen','table']}],
      aha:'자리도 때도 같은 그림이에요. 속은 in, 위·요일은 on, 한 점은 at.',
      reason:{kind:'한국어에 없어서',text:'많은 분이 시간 앞에서도 헷갈려요. 한국어는 "에" 하나로 되는 일이 많아서 그럴 수 있어요.'}
    },
    C:{
      scene:'친구에게 내 위치와 만날 시간을 두 문장으로 알려 주려는데, 둘째 문장이 이어지지 않았어요.',
      art:{type:'prep',which:'all'},
      caption:'위치 한 문장, 시간 한 문장. 같은 그림을 떠올리며 이어서 말해요.',
      sets:[
        {en:['My keys are in my bag.','My bag is on the table.'],ko:'제 열쇠는 가방 안에 있어요. 제 가방은 탁자 위에 있어요.'},
        {en:["I'm at the station now.",'We meet at seven.'],ko:'저는 지금 역에 있어요. 우리는 7시에 만나요.'}],
      school:{term:'전치사',text:'in, on, at 같은 말을 학교에서는 "전치사"라고 해요. 이름은 몰라도 그림으로 고르면 충분해요.'},
      aha:'위치 한 문장, 시간 한 문장. 그림만 떠올리면 두 문장이 이어져요.'
    }
  }
});
