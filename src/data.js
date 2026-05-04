export const FACTORS = {
  O: { name: '개방성', color: '#6B63CF', bg: '#EEEDFE', label: 'Openness' },
  C: { name: '성실성', color: '#1D9E75', bg: '#E1F5EE', label: 'Conscientiousness' },
  E: { name: '외향성', color: '#D48C0F', bg: '#FAEEDA', label: 'Extraversion' },
  A: { name: '친화성', color: '#C44D78', bg: '#FBEAF0', label: 'Agreeableness' },
  N: { name: '신경증', color: '#2E7FBF', bg: '#E6F1FB', label: 'Neuroticism' },
};

export const DATA = {
  O: {
    ...FACTORS.O,
    facets: [
      { id: 'O1', name: '상상력',      qs: ['백일몽이나 상상을 즐긴다.', '이야기나 상상의 세계를 만드는 것을 좋아한다.', '현실을 벗어난 상상을 자주 한다.'] },
      { id: 'O2', name: '심미성',      qs: ['예술이나 음악에서 깊은 감동을 받는다.', '아름다운 것에 쉽게 매료된다.', '시나 문학에서 미적 감흥을 느낀다.'] },
      { id: 'O3', name: '감수성',      qs: ['다양한 감정을 풍부하게 느끼는 편이다.', '감정이 중요한 삶의 일부라고 생각한다.', '내 감정 변화를 민감하게 인식한다.'] },
      { id: 'O4', name: '모험심',      qs: ['새로운 활동이나 경험을 시도하는 것이 즐겁다.', '여행할 때 익숙한 곳보다 새로운 곳을 선호한다.', '다양한 문화와 음식을 경험하는 것을 즐긴다.'] },
      { id: 'O5', name: '지적 호기심', qs: ['복잡한 문제를 탐구하는 것이 즐겁다.', '이론적이거나 추상적인 토론을 좋아한다.', '다양한 분야의 지식을 쌓는 것에 관심이 많다.'] },
      { id: 'O6', name: '가치 개방성', qs: ['사회적 관습이나 전통을 다시 생각해 볼 필요가 있다고 느낀다.', '다양한 종교나 윤리적 관점에 열린 태도를 가진다.', '내 가치관이 시간에 따라 변할 수 있다고 생각한다.'] },
    ],
  },
  C: {
    ...FACTORS.C,
    facets: [
      { id: 'C1', name: '유능감',      qs: ['대부분의 과제를 잘 해낼 수 있다고 믿는다.', '문제를 해결할 때 자신감이 있다.', '어려운 상황에서도 효과적으로 대응한다.'] },
      { id: 'C2', name: '질서/체계화',  qs: ['주변을 항상 깔끔하게 정리한다.', '물건에 제자리가 있고 그 자리를 지킨다.', '체계적으로 정리된 환경을 선호한다.'] },
      { id: 'C3', name: '책임감',       qs: ['도덕적 의무를 철저히 이행한다.', '약속을 지키는 것을 매우 중요하게 생각한다.', '규칙을 어기는 것이 매우 불편하게 느껴진다.'] },
      { id: 'C4', name: '성취 지향성', qs: ['높은 목표를 세우고 달성하기 위해 노력한다.', '현재에 안주하지 않고 더 나은 성과를 추구한다.', '야심차고 성취 욕구가 강하다.'] },
      { id: 'C5', name: '자기 규율',   qs: ['하기 싫더라도 해야 할 일을 먼저 한다.', '한번 시작한 일은 끝까지 해낸다.', '주의가 산만해져도 다시 과제에 집중할 수 있다.'] },
      { id: 'C6', name: '신중성',      qs: ['행동하기 전에 충분히 생각한다.', '중요한 결정을 내릴 때 신중하게 검토한다.', '충동적으로 행동하지 않으려 노력한다.'] },
    ],
  },
  E: {
    ...FACTORS.E,
    facets: [
      { id: 'E1', name: '친밀함',    qs: ['사람들에게 친근하게 다가가는 편이다.', '다른 사람과 쉽게 따뜻한 관계를 형성한다.', '처음 만나는 사람도 편하게 대할 수 있다.'] },
      { id: 'E2', name: '사교성',    qs: ['많은 사람이 모이는 자리를 즐긴다.', '혼자보다 여럿이 함께하는 것이 더 즐겁다.', '사회적 모임에서 활력을 얻는다.'] },
      { id: 'E3', name: '자기 주장', qs: ['그룹에서 리더 역할을 맡는 것이 자연스럽다.', '내 의견을 자신 있게 표현한다.', '토론이나 회의에서 적극적으로 발언한다.'] },
      { id: 'E4', name: '활동성',    qs: ['항상 바쁘게 활동하는 것을 좋아한다.', '에너지 넘치게 여러 가지 일을 동시에 하는 편이다.', '빠른 속도로 생활하는 것이 좋다.'] },
      { id: 'E5', name: '자극 추구', qs: ['스릴이나 모험을 즐기는 편이다.', '자극적이고 흥미로운 경험을 추구한다.', '평범하고 단조로운 생활은 지루하다.'] },
      { id: 'E6', name: '긍정적 정서', qs: ['자주 행복하고 즐거운 기분을 느낀다.', '삶에 대해 전반적으로 낙관적이다.', '웃음이 많고 기분이 밝은 편이다.'] },
    ],
  },
  A: {
    ...FACTORS.A,
    facets: [
      { id: 'A1', name: '신뢰성', qs: ['대부분의 사람들은 선한 의도를 가지고 있다고 믿는다.', '처음 만나는 사람도 기본적으로 신뢰한다.', '다른 사람의 말을 의심하지 않는 편이다.'] },
      { id: 'A2', name: '정직성', qs: ['사회적 압력에도 내 입장을 솔직하게 말한다.', '타인의 비위를 맞추기 위해 거짓말하는 것이 불편하다.', '진실을 말하는 것을 매우 중요하게 생각한다.'] },
      { id: 'A3', name: '이타성', qs: ['어려운 사람을 도울 때 큰 보람을 느낀다.', '내 시간과 에너지를 타인을 위해 기꺼이 나눈다.', '다른 사람의 필요를 충족시켜 주는 것이 즐겁다.'] },
      { id: 'A4', name: '협조성', qs: ['의견 충돌이 생기면 양보하는 편이다.', '갈등을 피하기 위해 내 입장을 조정한다.', '다른 사람의 요청에 쉽게 동의한다.'] },
      { id: 'A5', name: '겸손성', qs: ['내 성취를 자랑하는 것이 불편하다.', '다른 사람보다 우월하다고 생각하지 않는다.', '자신을 낮추고 겸손하게 행동하는 편이다.'] },
      { id: 'A6', name: '공감능력', qs: ['어려운 처지에 있는 사람에게 쉽게 감동받는다.', '사회적 약자를 위한 정책에 공감한다.', '타인의 고통에 마음이 움직인다.'] },
    ],
  },
  N: {
    ...FACTORS.N,
    facets: [
      { id: 'N1', name: '불안',  qs: ['걱정이 많고 불안감을 자주 느낀다.', '위험하거나 나쁜 일이 생길까봐 두려울 때가 많다.', '긴장하고 초조한 감정을 자주 경험한다.'] },
      { id: 'N2', name: '분노',  qs: ['쉽게 화가 나거나 짜증이 나는 편이다.', '부당한 대우를 받으면 오래 화가 지속된다.', '분노를 참는 것이 어려울 때가 있다.'] },
      { id: 'N3', name: '우울',  qs: ['기분이 자주 가라앉거나 우울해진다.', '삶에서 희망이 느껴지지 않을 때가 있다.', '슬픔이나 절망감을 자주 경험한다.'] },
      { id: 'N4', name: '자의식', qs: ['다른 사람이 나를 어떻게 볼지 걱정된다.', '사회적 상황에서 부끄럽거나 불안할 때가 많다.', '타인의 평가에 지나치게 민감하다.'] },
      { id: 'N5', name: '충동성', qs: ['유혹에 쉽게 저항하지 못하는 편이다.', '감정에 따라 충동적으로 행동할 때가 있다.', '장기적 목표보다 즉각적인 만족을 추구할 때가 있다.'] },
      { id: 'N6', name: '스트레스 취약성', qs: ['압박감이 심한 상황에서 무너질 것 같은 느낌이 든다.', '스트레스가 심하면 집중력이 크게 떨어진다.', '위기 상황에서 패닉에 빠질 때가 있다.'] },
    ],
  },
};

// Build flat question list
export const QUESTIONS = [];
Object.entries(DATA).forEach(([fk, fd]) => {
  fd.facets.forEach((facet) => {
    facet.qs.forEach((text, qi) => {
      QUESTIONS.push({ text, factor: fk, facetId: facet.id, facetName: facet.name, qi });
    });
  });
});

// Build facet → question index map
export const FACET_INDICES = {};
QUESTIONS.forEach((q, i) => {
  if (!FACET_INDICES[q.facetId]) FACET_INDICES[q.facetId] = [];
  FACET_INDICES[q.facetId].push(i);
});

export const LIKERT_LABELS = ['전혀 아니다', '아니다', '보통이다', '그렇다', '매우 그렇다'];

export function computeScores(answers) {
  const facetScores = {};
  Object.values(DATA).forEach((fd) => {
    fd.facets.forEach((f) => {
      const vals = (FACET_INDICES[f.id] || [])
        .map((i) => answers[i])
        .filter((v) => v !== undefined);
      facetScores[f.id] = vals.length
        ? Math.round(((vals.reduce((a, b) => a + b, 0) / vals.length) - 1) / 4 * 100)
        : 0;
    });
  });

  const factorScores = {};
  Object.entries(DATA).forEach(([fk, fd]) => {
    const subs = fd.facets.map((f) => facetScores[f.id]);
    factorScores[fk] = Math.round(subs.reduce((a, b) => a + b, 0) / subs.length);
  });

  // Effective scores for ranking (N inverted: high N = weak, low N = strong)
  const effectiveScores = {};
  Object.entries(facetScores).forEach(([id, sc]) => {
    effectiveScores[id] = id[0] === 'N' ? 100 - sc : sc;
  });

  return { facetScores, factorScores, effectiveScores };
}

export function getTopBottom(effectiveScores) {
  const all = Object.entries(effectiveScores)
    .map(([id, eff]) => {
      const fk = id[0];
      const fd = DATA[fk];
      const facet = fd.facets.find((f) => f.id === id);
      return { id, fk, facetName: facet.name, factorName: fd.name, color: fd.color, bg: fd.bg, eff };
    })
    .sort((a, b) => b.eff - a.eff);
  return { top5: all.slice(0, 5), bot5: all.slice(-5).reverse() };
}
