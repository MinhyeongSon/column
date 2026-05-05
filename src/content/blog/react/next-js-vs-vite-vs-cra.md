---
title: '[React] Next.js VS Vite VS CRA'
pubDate: 2024-06-14
heroImage: ../../../assets/blog/react-next-js-vs-vite-vs-cra/img.webp
heroAlt: '[React] Next.js VS Vite VS CRA'
eyebrow: 'React'
issue: 'Issue 02'
minutesToRead: 2
tags:
  - Next
  - Spa
  - CSR
  - SSR
  - Vite
  - React
---
오늘은 React App을 생성하고 사용하는 세가지의 세계관을 이야기하려고 하는데, 뭐 정확히 어떤 용어를 써야할지 모르겠어서 난 세계관이라고 부른다. React App을 생성하는 방법은 다양하다. 뭐 지금 내가 언급할 이 세가지를 제외하고 더 있을 수도 있음. 근데 주로 이 세가지를 사용하게 된다.

#### 1. 기본 소개

첫번째는 CRA (Create React App) 이다. 전통적으로, 가장 기본적으로 React를 시작할 때 사용하게 되는데 우리가 알고 있는 가장 기본적인 Webpack이라는 번들러랑 Babel이라는 컴파일러등 으로 세팅되어있는 React App을 세팅해준다. React 자체가 SPA, CSR을 목적으로 나왔던 프레임워크이기 때문에 기본적으로 SPA, CSR에 큰 비중을 두고 있다.

두번째는 Vite다. 이건 이제 vue를 위해서 나왔던 번들러긴 한데(실제로 vue는 얘 쓰는걸 권장함.) , React도 사용할 수 있다. 내가 주로 사용하는게 얘임. SPA, CSR이 성숙해져가면서 빌드 속도나 간편한 번들 최적화 등의 요구사항이 생겨나고 이런 흐름에 발 맞춰서 많이 사용되고 있다. (애초에 얘가 esbuild를 사용한 빌드 속도를 자랑거리로 들고 나왔음.) 당연히 이런 이유로 SPA, CSR에 큰 비중을 두고 있다. 뭐 최근에 공식문서 안에 SSR 이런거도 있긴 하던데, 자세히 안읽어봐서 이게 Next와 같은 SSR을 제공하는지 ISR을 할 수 있는지 이건 모르겠음. ( ISR 써야할땐 레퍼런스 많은 Next를 쓰는게 정배라서 Next 쓰긴함.)

세번째는 Next.js 다. 출시때 부터 React App을 이 놈 하나로 한 큐에 끝낼 수 있다. 라는 너낌으로 Vercel이 내놓은 프레임워크임. 살짝 Front 계의 Spring을 지향하는 느낌이 없잖아 있다. 자신들만의 생태계 구축이 확실하게 되어있고, 개발자 입장에서 정말 손 많이 안대고 React App 개발을 할 수 있게끔 많은 기능을 제공한다. 확실히 어려운 내용 공부할 거 없이 Next 공부하면 React App 하나 뚝딱 만들게끔 해줌. 근데 최근에 Next14 발표 때 예전 PHP랑 유사한 행보를 보여서 쎄한 느낌을 지울 수가 없음.

#### 2. 본론

이 내용을 쓰는 이유는 용도 분간 못하고 막 쓰는 경우가 생기니 그러지 말자고 쓰는건데, 예를 들면 이런것이다. React는 애초에 SPA, CSR을 얘기하면서 나온 프레임워크다. 기존의 Application이 데이터도 만져 화면도 그려 이것저것 할 일이 많으니까 클라이언트도 도와봐라. 화면 그리는거 정도는 클라이언트가 하면 되지 않겠냐 이런 방향성임. SPA, CSR, SSR 이런 개념은 이전 글을 본다.

[2023.06.02 - [Dev/envSet] - [FrameWork] Next.js를 시작하기 전에 (SSR은 무엇인가?)](https://openotadev.tistory.com/48)