# A-SIDE: Psychological Research Archive

부모의 심리적 통제, 조건부 애정, 조건부 자존감에 관한 실제 심리학 논문을 한국어로 정리한 정적 웹사이트입니다. 서버와 빌드 과정이 없습니다.

- `index.html`: 첫 화면
- `concepts.html`: 관련 개념
- `papers/`: 논문별 문서 (파일 하나가 주소 하나)
- `data/papers.js`: 논문 목록
- `css/style.css`, `js/site.js`: 디자인과 동작

## 논문 추가하기

1. `papers/_template.html`을 복사해 `papers/저자-연도.html`로 저장하고 내용을 채웁니다. 아래쪽 `data-id`도 파일 이름과 같게 바꿉니다.
2. `data/papers.js`에 같은 `id`로 한 덩어리를 추가합니다.

## 작성 원칙

- 확인하지 못한 정보는 쓰지 않고, 확인하지 못했다고 적습니다.
- 각 절의 `data-basis`에 근거(원문, 초록, 후속 문헌)를 적습니다.
- 연구 결과와 해설을 섞지 않습니다. 해설은 `sec edit` 절에 적습니다.
- 등장인물이나 플롯 설정은 넣지 않습니다.
