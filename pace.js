/* 今日の目安。試験日から逆算して、新しい問題を1日に何問解くかを決める。学習アプリで同じものを使う（片方だけを直さない）。
   ・期間を3つに分ける。覚える期間 → 予備 → 演習の期間。演習は試験前の60日（全体の3分の1まで）、予備はその前の14日（全体の10分の1まで）。
   ・残りの新しい問題を、予備と演習を除いた日数で割る。毎日計算し直すので、休んだ分は、残りの日に分かれる。覚える期間の終わりに集まる分は、初めの3倍までにして、予備へ回す。
   ・最近の復習の正解が6割に届かないときは、半分にする。ただし、1日の数が初めの1.5倍を超えたら、半分にしない（終わらなくなるため）。 */
'use strict';
const PACE = (() => {
  const SPLIT = { drill: 60, spare: 14 }, LOW = .6, MIN = 20, MANY = 20;
  const ja = d => { const x = new Date(d * 864e5); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日`; };
  // t:今日  left:試験まであと何日か  total:全部の問題の数  seen:1回でも解いた数  days:日ごとの記録 { 日: { n:新しく解いた数, r:日が来た復習の数, g:そのうち正解 } }
  // 返すもの { step:'learn' 覚える・'spare' 予備・'drill' 演習・'done' 全部を1回解き終えた, goal:今日の新しい問題の数, did:今日もう解いた数, rest:今日の初めに残っていた数, end:いつまでに, half:半分にしたか, many:多すぎるか }
  const plan = ({ t, left, total, seen, days }) => {
    const exam = t + left, keys = Object.keys(days).map(Number).filter(d => d <= t && d > exam - 365), start = Math.min(t, ...keys), all = exam - start;
    const drill = exam - Math.min(SPLIT.drill, Math.floor(all / 3)), aim = drill - Math.min(SPLIT.spare, Math.floor(all / 10)), did = (days[t] || {}).n || 0, rest = total - seen + Math.min(did, seen);
    const out = { goal: 0, did, rest, end: aim, half: false, many: false };
    if(!rest || total === seen) return { ...out, step: 'done' }; if(t >= drill) return { ...out, step: 'drill' };
    const end = t < aim ? aim : drill, first = Math.ceil(total / Math.max(1, aim - start)), base = Math.min(Math.ceil(rest / (end - t)), Math.max(first * 3, Math.ceil(rest / (drill - t))));   // 休んだ分が終わりの日に集まるときは、初めの3倍までにして、残りを予備へ回す
    // 復習の正解は、昨日までの2週間から、新しい順に20問以上たまるまでを見る。今日の分を入れないのは、解いている間に数が変わらないようにするため
    let r = 0, g = 0; for(let d = t - 1; d >= t - 14 && r < MIN; d--){ const x = days[d] || {}; r += x.r || 0; g += x.g || 0; }
    const half = r >= MIN && g / r < LOW && base > 1 && base <= first * 1.5;
    return { ...out, step: t < aim ? 'learn' : 'spare', end, goal: Math.min(rest, half ? Math.ceil(base / 2) : base), half, many: base > MANY };
  };
  // ホームの欄。due:今日の復習の数  last:演習の期間にすること
  const home = (p, due, last) => {
    const ok = p.did >= p.goal, rv = due ? `復習 ${due}問` : '', line = p.goal ? [rv, `新しい問題 ${p.goal}問${p.did ? `（今日 ${p.did}問）` : ''}`].filter(Boolean).join(' ＋ ') : rv || last;
    const why = p.step === 'done' ? `全部の問題を1回ずつ解き終わりました。${last}と復習を進めてください。` : p.step === 'drill' ? `試験前の演習の期間です。新しい問題は増やさず、${last}と復習を進めてください。`
      : p.many ? '1日の数が多めです。過去に多く出ている分野から進めてください。' : p.half ? '最近の復習の正解が6割に届いていないので、新しい問題を半分にしています。復習を先にしてください。'
      : ok && !due ? '今日の目安は終わりました。' : `${ja(p.end)}までに、全部の問題を1回ずつ解き終える計算です。${p.step === 'spare' ? '予備の期間に入っています。' : ''}`;
    return `<div class="card pace"><h3>今日の目安</h3><p>${line}</p><p class="m">${why}</p></div>`;
  };
  // 使い方の説明。what:数に入れる問題  last:演習の期間にすること
  const how = (what, last) => `<li><b>今日の目安</b>：試験日から逆算して、新しい問題を1日に何問解くかを出します。数に入れるのは、${what}です。<ul><li>試験前の60日は、${last}と復習にあてる演習の期間です。その前に、休んだ日や覚え直しのための予備を2週間とります。残りの日数で、まだ解いていない問題を割ります。</li><li>復習は、新しい問題より先にします。</li><li>最近の復習の正解が6割に届かないときは、新しい問題を半分にします。ただし、1日の数が初めの1.5倍を超えたときは、終わらなくなるので減らしません。</li><li>毎日計算し直します。休んでも、次の日に全部は足さず、残りの日に分けます。1日の数は、予備の期間も使って、なるべく初めの3倍までにします。</li><li>始めるのが遅いときは、演習の期間を全体の3分の1まで、予備を10分の1までに縮めます。</li></ul>目安なので、多く解いても、少なくてもかまいません。</li>`;
  return { plan, home, how };
})();
