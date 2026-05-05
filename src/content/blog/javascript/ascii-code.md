---
title: '[JavaScript] ASCII Code'
pubDate: 2023-06-26
heroImage: ../../../assets/blog/javascript-ascii-code/img.png
heroAlt: '[JavaScript] ASCII Code'
eyebrow: 'JavaScript'
issue: 'Issue 02'
minutesToRead: 2
tags: []
---
오늘은 코테 풀다가 생각나서 쓴다. ASCII 코드 쓰면 상당히 단순하게 풀릴 수 있는 문제들이 있는데, 우선 적어도 내주변에선 잘 떠올리지 않는 케이스가 많다보니 한번 남겨두면 도움이 되지 않을까 함.

우선 ASCII 코드가 뭔지부터 한 번 확인한다.

#### 1. ASCII Code

![](../../../assets/blog/javascript-ascii-code/img_1.png)

우선 백날 설명하는 것보다 한번 보는게 낫다고 생각해서 띄워봤는데, 이게 아스키코드표다.

저 10진수, 16진수, 문자들이 컴퓨터에게는 동일한거로 받아들여지는건데, 자세히 설명하면 8비트의 공간 안에서 많이 사용하게 되는 내용들을 미리 할당해놓은 것이라고 생각하면 되겠다. (엄밀히 따지면 7비트긴함.)

물론 JavaScript에서만 쓰는거도 아니고 컴퓨터와 인간의 소통을 위한것이라 어떤 언어든 동일한게 있다.

다 외워서 사용할 필요도 없고, 특정 텍스트를 숫자로 바꿔주거나, 그 역까지도 가능케 해주는 문법이 있기 때문에 잘 사용하면 편할 때가 많다.

#### 2. JavaScript에서 ASCII Code 사용하기

**1) 문자열 10진수로 치환**
```javascript
const value = 'A'
console.log(value.charCodeAt(0)); //65
```
위 처럼, string.charCodeAt([위치(인덱스)]) 를 사용해주면 저 아스키코드표의 10진수를 뽑아낼 수 있다. 진법 치환은 아래글에서 다뤘으니 여기서 확인하면 되겠다.

[2023.05.23 - [Dev/JavaScript] - [JavaScript] parseInt()](https://openotadev.tistory.com/37)