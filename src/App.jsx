import { useState, useMemo, useCallback, useEffect } from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import { DATA, QUESTIONS, LIKERT_LABELS, computeScores, getTopBottom } from './data.js';

/* ── Google Apps Script 웹훅 URL ──────────────────────────
   배포 후 아래 URL을 실제 Apps Script 웹 앱 URL로 교체하세요.
   -------------------------------------------------------- */
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzxCqQaZg8Iq80wmQU9_r_IqZINf2xSNSPyOinM66l4N5XgyitJSyP_4pKRih10zvQ0/exec';

/* ─────────────────── Shared UI ─────────────────── */
const Card = ({ children, style = {} }) => (
  <div style={{
    background: '#fff', border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)', padding: '20px', ...style,
  }}>
    {children}
  </div>
);

const Dot = ({ color, size = 8 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: color, flexShrink: 0 }} />
);

const AGE_OPTIONS = ['10대', '20대', '30대', '40대', '50대', '60대 이상'];

/* ─────────────────── Intro Screen ─────────────────── */
function IntroScreen({ onStart }) {
  const [company, setCompany] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  const handleStart = () => {
    if (!company.trim()) { setError('회사명을 입력해 주세요.'); return; }
    if (!age) { setError('연령대를 선택해 주세요.'); return; }
    onStart({ company: company.trim(), age });
  };

  return (
    <div className="fade-up" style={{ maxWidth: 560, margin: '0 auto', padding: '3rem 1.25rem 2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--color-text-muted)', fontWeight: 500 }}>퍼포먼스플러스랩</span>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1.25, marginBottom: 10 }}>
          Big 5 성격 진단
        </h1>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
          NEO-PI-R 기반 5요인 30개 하위 요소 분석
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 24 }}>
        {Object.entries(DATA).map(([k, f]) => (
          <div key={k} style={{
            background: f.bg, border: `1px solid ${f.color}22`,
            borderRadius: 'var(--radius-md)', padding: '11px 14px',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{k}</span>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{f.name}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 1 }}>하위 요소 6개</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {[['90', '문항'], ['약 20분', '소요'], ['30', '하위 요소']].map(([n, l]) => (
          <div key={l} style={{ flex: 1, background: '#fff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '13px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-0.5px' }}>{n}</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>

      <Card style={{ marginBottom: 16, padding: '20px' }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--color-text-primary)' }}>
          진단 전 기본 정보 입력
        </h3>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: 6 }}>
            회사명 <span style={{ color: '#E53E3E' }}>*</span>
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => { setCompany(e.target.value); setError(''); }}
            placeholder="예) 퍼포먼스플러스랩"
            style={{
              width: '100%', padding: '11px 14px', fontSize: 14,
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
              outline: 'none', background: '#FAFAF9', transition: 'border-color 0.15s',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#6B63CF'; e.target.style.background = '#fff'; }}
            onBlur={(e) => { e.target.style.borderColor = 'var(--color-border)'; e.target.style.background = '#FAFAF9'; }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
            연령대 <span style={{ color: '#E53E3E' }}>*</span>
          </label>
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            {AGE_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => { setAge(opt); setError(''); }}
                style={{
                  padding: '8px 14px', fontSize: 13,
                  fontWeight: age === opt ? 600 : 400,
                  borderRadius: 'var(--radius-sm)',
                  border: age === opt ? '2px solid #6B63CF' : '1px solid var(--color-border)',
                  background: age === opt ? '#EEEDFE' : '#fff',
                  color: age === opt ? '#534AB7' : 'var(--color-text-secondary)',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >{opt}</button>
            ))}
          </div>
        </div>

        {error && <p style={{ fontSize: 12, color: '#E53E3E', marginTop: 12 }}>{error}</p>}
      </Card>

      <button
        onClick={handleStart}
        style={{
          width: '100%', padding: '14px', fontSize: 15, fontWeight: 700,
          background: 'var(--color-purple)', color: '#fff',
          borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer',
          letterSpacing: '-0.3px', transition: 'opacity 0.15s',
        }}
        onMouseEnter={(e) => { e.target.style.opacity = '0.9'; }}
        onMouseLeave={(e) => { e.target.style.opacity = '1'; }}
      >
        진단 시작하기
      </button>
      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--color-text-muted)', marginTop: 12 }}>
        응답은 Google Sheets에 저장됩니다.
      </p>
    </div>
  );
}

/* ─────────────────── Survey Screen ─────────────────── */
function SurveyScreen({ current, selected, onSelect, onNext, onPrev }) {
  const q = QUESTIONS[current];
  const fd = DATA[q.factor];
  const pct = Math.round((current / QUESTIONS.length) * 100);
  const isLast = current + 1 === QUESTIONS.length;

  return (
    <div className="fade-in" style={{ maxWidth: 560, margin: '0 auto', padding: '2rem 1.25rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>
            {current + 1} / {QUESTIONS.length}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Dot color={fd.color} size={6} />
            <span style={{ fontSize: 12, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
              {fd.name} · {q.facetName}
            </span>
          </div>
        </div>
        <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: fd.color, borderRadius: 2, transition: 'width 0.4s ease' }} />
        </div>
      </div>

      <Card style={{ minHeight: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', padding: '28px 24px' }}>
        <p style={{ fontSize: 18, fontWeight: 600, textAlign: 'center', lineHeight: 1.7, letterSpacing: '-0.3px' }}>
          {q.text}
        </p>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: '1.25rem' }}>
        {LIKERT_LABELS.map((lbl, li) => {
          const val = li + 1;
          const sel = selected === val;
          return (
            <button key={val} onClick={() => onSelect(val)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 16px', width: '100%', textAlign: 'left',
              borderRadius: 'var(--radius-sm)',
              border: sel ? `2px solid ${fd.color}` : '1px solid var(--color-border)',
              background: sel ? fd.bg : '#fff',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                background: sel ? fd.color : 'var(--color-border-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
                color: sel ? '#fff' : 'var(--color-text-muted)',
              }}>{val}</div>
              <span style={{ fontSize: 14, color: sel ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: sel ? 600 : 400 }}>
                {lbl}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onPrev} disabled={current === 0} style={{
          flex: 1, padding: '13px', fontSize: 14, fontWeight: 600,
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
          background: '#fff', color: 'var(--color-text-secondary)',
          cursor: current === 0 ? 'not-allowed' : 'pointer',
          opacity: current === 0 ? 0.4 : 1,
        }}>이전</button>
        <button onClick={onNext} disabled={selected === null} style={{
          flex: 2, padding: '13px', fontSize: 14, fontWeight: 700,
          border: 'none', borderRadius: 'var(--radius-sm)',
          background: selected !== null ? fd.color : 'var(--color-border)',
          color: selected !== null ? '#fff' : 'var(--color-text-muted)',
          cursor: selected === null ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s',
        }}>{isLast ? '결과 보기' : '다음'}</button>
      </div>
    </div>
  );
}

/* ─────────────────── Result Screen ─────────────────── */
function ResultScreen({ answers, userInfo, onReset }) {
  const [submitStatus, setSubmitStatus] = useState('idle');

  const { facetScores, factorScores, effectiveScores } = useMemo(() => computeScores(answers), [answers]);
  const { top5, bot5 } = useMemo(() => getTopBottom(effectiveScores), [effectiveScores]);

  useEffect(() => {
    const submit = async () => {
      if (APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL_HERE') return;
      setSubmitStatus('sending');
      try {
        const row = {
          timestamp: new Date().toLocaleString('ko-KR'),
          company: userInfo.company,
          age: userInfo.age,
          O: factorScores.O, C: factorScores.C, E: factorScores.E,
          A: factorScores.A, N: factorScores.N,
          ...Object.fromEntries(
            Object.values(DATA).flatMap(fd =>
              fd.facets.map(f => [f.id, facetScores[f.id]])
            )
          ),
        };
        const formData = new FormData();
        formData.append('data', JSON.stringify(row));
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: formData,
        });
        setSubmitStatus('done');
      } catch {
        setSubmitStatus('error');
      }
    };
    submit();
  }, []);

  const radarData = Object.entries(DATA).map(([k, f]) => ({
    factor: f.name, value: factorScores[k], fullMark: 100,
  }));

  const CircleCard = ({ item }) => {
    const disp = item.fk === 'N' ? 100 - facetScores[item.id] : facetScores[item.id];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1, minWidth: 68, maxWidth: 106 }}>
        <div style={{
          width: 68, height: 68, borderRadius: '50%',
          border: `2.5px solid ${item.color}`, background: item.bg,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: item.color, lineHeight: 1 }}>{disp}</span>
          <span style={{ fontSize: 10, color: item.color, opacity: 0.7 }}>점</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{item.facetName}</div>
          <div style={{ fontSize: 10, color: item.color, marginTop: 2 }}>{item.factorName}</div>
        </div>
      </div>
    );
  };

  const FacetBars = ({ fk }) => {
    const fd = DATA[fk];
    return (
      <div>
        {fd.facets.map((facet) => {
          const sc = facetScores[facet.id];
          return (
            <div key={facet.id} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{facet.name}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: fd.color }}>{sc}%</span>
              </div>
              <div style={{ height: 6, background: 'var(--color-border-light)', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${sc}%`, background: fd.color, borderRadius: 3, transition: 'width 0.6s ease' }} />
              </div>
            </div>
          );
        })}
        {fk === 'N' && (
          <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 8 }}>
            * 낮을수록 정서적으로 안정적입니다.
          </p>
        )}
      </div>
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      return (
        <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, padding: '8px 12px', fontSize: 13, fontWeight: 600 }}>
          {payload[0].payload.factor}: {payload[0].value}%
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fade-up" style={{ maxWidth: 620, margin: '0 auto', padding: '2rem 1.25rem 3rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 8 }}>나의 성격 프로파일</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: '#534AB7', background: '#EEEDFE', borderRadius: 20, padding: '3px 12px', fontWeight: 500 }}>
            {userInfo.company}
          </span>
          <span style={{ fontSize: 13, color: '#534AB7', background: '#EEEDFE', borderRadius: 20, padding: '3px 12px', fontWeight: 500 }}>
            {userInfo.age}
          </span>
        </div>
      </div>

      {submitStatus === 'sending' && (
        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 10 }}>📤 결과를 저장하는 중...</p>
      )}
      {submitStatus === 'done' && (
        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--color-green)', marginBottom: 10 }}>✅ 결과가 저장되었습니다.</p>
      )}
      {submitStatus === 'error' && (
        <p style={{ textAlign: 'center', fontSize: 12, color: '#E53E3E', marginBottom: 10 }}>⚠️ 저장 중 오류가 발생했습니다.</p>
      )}

      <Card style={{ marginBottom: 12, padding: '16px 8px 8px' }}>
        <ResponsiveContainer width="100%" height={270}>
          <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
            <PolarGrid gridType="polygon" stroke="#E8E6E1" />
            <PolarAngleAxis dataKey="factor" tick={{ fontSize: 13, fontWeight: 600, fill: '#6B6960', fontFamily: 'Noto Sans KR, sans-serif' }} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Radar dataKey="value" stroke="#6B63CF" fill="#6B63CF" fillOpacity={0.18} strokeWidth={2.5}
              dot={{ r: 5, fill: '#6B63CF', strokeWidth: 0 }} />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {Object.entries(DATA).map(([k, f]) => (
          <div key={k} style={{ flex: 1, minWidth: 80, background: f.bg, borderRadius: 'var(--radius-sm)', padding: '10px 8px', textAlign: 'center', border: `1px solid ${f.color}22` }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: f.color, letterSpacing: '-0.5px' }}>
              {factorScores[k]}<span style={{ fontSize: 11 }}>%</span>
            </div>
            <div style={{ fontSize: 11, color: f.color, marginTop: 2, fontWeight: 500 }}>{f.name}</div>
          </div>
        ))}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, paddingBottom: 14, borderBottom: '1px solid var(--color-border)', marginBottom: 18 }}>종합분석</h3>
        <div style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Dot color="var(--color-green)" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>이런 성향이 강해요!</span>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {top5.map((item) => <CircleCard key={item.id} item={item} />)}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Dot color="var(--color-pink)" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>이런 성향이 약해요!</span>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {bot5.map((item) => <CircleCard key={item.id} item={item} />)}
          </div>
          <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 12 }}>
            * 신경증 하위 요소는 역산 반영합니다. 낮은 신경증 = 정서적 강점.
          </p>
        </div>
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>하위 요소별 점수</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
        {Object.entries(DATA).map(([k, f]) => (
          <Card key={k} style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>{k}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: f.color, marginLeft: 'auto' }}>{factorScores[k]}%</span>
            </div>
            <FacetBars fk={k} />
          </Card>
        ))}
      </div>

      <button onClick={onReset} style={{
        width: '100%', padding: '13px', fontSize: 14, fontWeight: 600,
        border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)',
        background: '#fff', color: 'var(--color-text-secondary)', cursor: 'pointer',
      }}>다시 진단하기</button>
    </div>
  );
}

/* ─────────────────── App ─────────────────── */
export default function App() {
  const [screen, setScreen] = useState('intro');
  const [userInfo, setUserInfo] = useState({ company: '', age: '' });
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const handleStart = useCallback(({ company, age }) => {
    setUserInfo({ company, age });
    setScreen('survey');
    setCurrent(0);
    setAnswers({});
    setSelected(null);
  }, []);

  const handleSelect = useCallback((val) => setSelected(val), []);

  const handleNext = useCallback(() => {
    if (selected === null) return;
    const newAnswers = { ...answers, [current]: selected };
    setAnswers(newAnswers);
    if (current + 1 < QUESTIONS.length) {
      const next = current + 1;
      setCurrent(next);
      setSelected(newAnswers[next] ?? null);
    } else {
      setScreen('result');
    }
  }, [selected, answers, current]);

  const handlePrev = useCallback(() => {
    if (current === 0) return;
    if (selected !== null) setAnswers((prev) => ({ ...prev, [current]: selected }));
    const prev = current - 1;
    setCurrent(prev);
    setSelected(answers[prev] ?? null);
  }, [current, selected, answers]);

  const handleReset = useCallback(() => {
    setScreen('intro');
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setUserInfo({ company: '', age: '' });
  }, []);

  return (
    <div style={{ minHeight: '100dvh' }}>
      {screen === 'intro' && <IntroScreen onStart={handleStart} />}
      {screen === 'survey' && (
        <SurveyScreen
          current={current} selected={selected}
          onSelect={handleSelect} onNext={handleNext} onPrev={handlePrev}
        />
      )}
      {screen === 'result' && (
        <ResultScreen answers={answers} userInfo={userInfo} onReset={handleReset} />
      )}
    </div>
  );
}
