---
title: '[React] Custom Hooks'
pubDate: 2023-06-28
heroImage: ../../../assets/blog/react-custom-hooks/img.png
heroAlt: '[React] Custom Hooks'
eyebrow: 'React'
issue: 'Issue 02'
minutesToRead: 2
tags: []
---
오랜만에 React 게시물을 가져왔다. 요 근래 이직 준비랍시고 JS 자체에만 많은 관심을 가졌는데, 그래도 React 하면서 알게 된 것들도 정리를 게을리 하면 안되기 때문에 가져왔음..

오늘 해볼 얘기는 Custom Hook에 대한 이야기인데 이 Hook 에 대한 개념자체가 조금 까다롭다보니, 한번 복습 때리고 커스텀 훅으로 넘어가볼 것이다.

#### 1) Hook

![](../../../assets/blog/react-custom-hooks/blob.jpg)

난 Hook이라고 하면 "히히 못가" 가 제일 먼저 떠오르는데 그 이유가 뭐냐하면 리액트 컴포넌트를 마운트 시킨다고하면 Hook 이 딸려오는것이라고 이미징 했기 때문이다. 당연히 스코프 같은 개념들이 적용되서 만들어지는 효과지만, 컴포넌트 하나를 그리려고 하면 리액트 컴포넌트 내에서 사용한 Hook이 덤으로 딸려오기 때문에 이렇게 이미징을 했다.

Hook은 함수형 컴포넌트를 사용하게 되면서 한번 실행되면 사라지는 함수의 특성을 보완하기 위해 만들어졌다고 나는 이해하고 있다. 내가 이해한 방법이 맞는지도 모르겠고 반쪽짜리일 수도 있긴 하지만 우선 설명해본다고 하면 함수 내에서 선언한 변수들은 함수가 실행 되고나면 사라져버리는데, 컴포넌트는 사용자들에게 관련 데이터를 보여주기 위해 해당 변수를 유지해야하는 입장이다. 그래서 함수는 Scope 내에 있던 걸 기억하고 있는다는 특성을 활용했다고 이해했다.

내가 이해한 것들에 대한 관련 배경지식들은 앞선 글들의 링크를 달아두겠다.

[2023.04.20 - [Dev/JavaScript] - [JavaScript] Scope & Closure](https://openotadev.tistory.com/14)