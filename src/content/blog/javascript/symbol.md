---
title: '[JavaScript] Symbol'
pubDate: 2023-07-17
heroImage: ../../../assets/blog/javascript-symbol/img.png
heroAlt: '[JavaScript] Symbol'
eyebrow: 'JavaScript'
issue: 'Issue 02'
minutesToRead: 2
tags:
  - javascript
  - symbol
  - ES6
---
이번엔 Symbol에 대한 이야기를 할건데, 이게 난 도저히 엇다써야할지 감이 안 잡혀서 이해가 힘들었다. 아무리 생각해도 ES6로 넘어오면서 언어 자체에 들어가있는 built-in 기능들을 위한 타입이지 않나? 정도 밖엔 감을 못잡았는데, 정리해보면 그래도 JS 개발자가 조금씩 사용할 수 있는 것들이 존재하긴한다. 또한, 우리가 당연하게 사용하고 있던 것들 역시 Symbol로 정의 되어있기 때문에 알고 있으면 JS에 대한 깊은 이해에도 도움이 될 것으로 생각한다.

#### 1. Symbol이란?

Symbol은 ES6부터 JavaScript에 추가된 타입으로, 특이한 녀석이다. 사용의 목적은 Property들의 충돌을 방지하기 위해 고유한 Property를 만드는 용도로 사용된다. 이런 식으로 설명하고 있는데, 이런 이해도 안되는 어려운 말은 갖다 치워두고, 쉽게 한번 설명 해본다.

내가 이해한 수준으로 설명해보면 Property를 딱 변경없이 정해놓고 사용해두고 싶은 그런게 있는데, 이럴 경우에 여기저기서 막 값이 바뀌는 그런 케이스를 방지하고 싶다. 이런 느낌이었는데, 예를 들면 딱 이런것이다.

앞서 Prototype에 대한 이야기를 했는데, Prototype chain을 끝까지 타고 따라가 보면 그 종점에는 Object가 있다고 얘기를 헀었다.

(링크 달아두겠음)

[2023.07.13 - [Dev/JavaScript] - [JavaScript] ProtoType (2)](https://openotadev.tistory.com/92)