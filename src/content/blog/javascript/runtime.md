---
title: '[JavaScript] JavaScript RunTime'
pubDate: 2023-06-27
heroImage: ../../../assets/blog/javascript-runtime/img.png
heroAlt: '[JavaScript] JavaScript RunTime'
eyebrow: 'JavaScript'
issue: 'Issue 02'
minutesToRead: 2
tags: []
---
오늘은 자바스크립트 런타임에 대한 이야기다. 원래 생각도 안하고 있었는데, 런타임에 이런이런 에러가 생길 수도 있다. 같은 얘기는 많이 했지만 그래서 런타임이 뭔지는 얘기를 안했어서 한번 이야기 검토한다 한다. 조금 어렵게 들릴 수도 있지만 우선 한번 시작해본다.

#### 1. 스레드 (Thread)

오늘 얘기할 JavaScript의 런타임을 얘기하려고 하면, 이 스레드라는 개념에 대해서 확실히 정리가 되어있어야한다. 그리고 이걸 이해하기 위해선 큐, 스택, 힙이 뭔지에 대해서도 알고 있어야하는데 우선 큐, 스택은 설명을 해둔게 있으니 그걸 보면 될 것 같고, heap은 조만간 정리해서 올려두도록 한다.

[2023.04.17 - [Dev/Algorithm] - [Algorithm] 큐와 스택(Queue, Stack) 그리고 트리(Tree)](https://openotadev.tistory.com/10)