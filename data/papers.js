/*
  논문 목록. 첫 화면의 목록과 문서 아래의 이전/다음 링크가 여기서 만들어집니다.

  논문을 추가하는 방법
  1. papers/_template.html 을 복사해 papers/저자-연도.html 로 저장하고 내용을 채웁니다.
  2. 아래 목록에 { ... }, 한 덩어리를 추가합니다. id 는 파일 이름과 같아야 합니다.
*/
window.PAPERS = [
  {
    id: "barber-1996",
    year: 1996,
    title: "Parental Psychological Control: Revisiting a Neglected Construct",
    ko: "부모의 심리적 통제: 간과된 구성개념의 재조명",
    authors: "Brian K. Barber",
    journal: "Child Development, 67(6), 3296–3319",
    about: "행동을 관리하는 통제와 아이의 생각과 감정에 개입하는 통제를 구분하고, 후자를 측정할 새 도구를 제시한 연구.",
    basis: "초록 확인",
    basisNote: "원문 미확보. 초록과 후속 문헌에 근거"
  },
  {
    id: "crocker-wolfe-2001",
    year: 2001,
    title: "Contingencies of Self-Worth",
    ko: "자기가치의 조건",
    authors: "Jennifer Crocker, Connie T. Wolfe",
    journal: "Psychological Review, 108(3), 593–623",
    about: "자존감이 높은가 낮은가보다 무엇에 걸려 있는가를 묻는 이론 논문. 성공과 실패에 따라 오르내리는 자존감의 구조를 다룬다.",
    basis: "초록 확인",
    basisNote: "원문 미확보. 초록과 제1저자의 후속 문헌에 근거"
  },
  {
    id: "assor-roth-deci-2004",
    year: 2004,
    title: "The Emotional Costs of Parents’ Conditional Regard: A Self-Determination Theory Analysis",
    ko: "부모의 조건부 애정이 치르는 정서적 비용: 자기결정이론 분석",
    authors: "Avi Assor, Guy Roth, Edward L. Deci",
    journal: "Journal of Personality, 72(1), 47–88",
    about: "기대에 부응할 때만 주어지는 애정이 내면의 압박, 흔들리는 자존감, 부모를 향한 원망과 함께 나타나는지 두 연구로 살핀 논문.",
    basis: "원문 확인",
    basisNote: "연구진 공개 PDF에 근거"
  }
];
