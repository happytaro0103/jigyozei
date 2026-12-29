// 答えの欄。問題を画面に出したまま、下から引き上げて答えを入れる。学習アプリで同じものを使う（ans.css と組）。
// 大きさは、min：見出しだけ、mid：半分、max：広げる。電卓を開いている間は one：入れている欄だけを1行で出す。
'use strict';
const Ans = (() => {
  const $ = s => document.querySelector(s), S = document.createElement('section'); S.id = 'asheet'; S.hidden = true; S.setAttribute('aria-label', '答え');
  S.innerHTML = `<div class="ah"><button class="gp" type="button"><i></i></button><b id="at"></b><span class="m" id="ac"></span><button class="tx" id="aj" data-act="ajump" hidden></button><button class="btn sub" id="ao" type="button">答えを入れる</button><span id="ae"></span></div>
<div class="ar"><button class="btn sub" data-act="amove:-1" aria-label="前の答えの欄">‹</button><div id="ab"></div><button class="btn sub" data-act="amove:1" aria-label="次の答えの欄">›</button></div>`;
  document.querySelector('#act').before(S);
  const B = $('#ab'), H = $('.ah'), G = $('.gp'); let size = 'min', key = '', shut = () => {};
  const isOne = () => S.classList.contains('as-one');
  const paint = one => { S.className = 'as-' + (one ? 'one' : size); const open = one || size !== 'min'; G.setAttribute('aria-expanded', open); G.setAttribute('aria-label', open ? '答えの欄をたたむ' : '答えの欄を開く'); };
  // o：{ key: 問題の名前（変わったら size に戻す）, size, t: 見出し, html: 中身, act: 右上のボタン, open: 開くボタンの名前 }。なければ隠す
  function set(o){ S.hidden = !o; if(!o){ B.innerHTML = key = ''; return; } const y = B.scrollTop, same = o.key === key; if(!same){ key = o.key; size = o.size; } $('#at').textContent = o.t; $('#ae').innerHTML = o.act || ''; $('#ao').textContent = o.open || '答えを入れる'; $('#ac').textContent = ''; B.innerHTML = o.html; paint(); B.scrollTop = same ? y : 0; }
  // e：電卓で入れている欄。jump：「問題の①を見る」の文字
  function one(e, jump){ B.querySelectorAll('.cur').forEach(x => x.classList.remove('cur')); const l = e && B.contains(e) && e.closest('label'); if(!l) return isOne() && paint(); l.classList.add('cur'); $('#aj').textContent = jump || ''; $('#aj').hidden = !jump; const a = [...B.querySelectorAll('label.in')], n = a.indexOf(l), b = S.querySelectorAll('.ar>.btn'); b.forEach((x, i) => { x.hidden = a.length < 2; x.disabled = !a[n + (i ? 1 : -1)]; }); paint(true); }
  const to = s => { if(isOne()) shut(); size = s; paint(); }, count = t => { $('#ac').textContent = t; };
  $('#ao').addEventListener('click', () => to('mid'));
  // つまみと見出しを、指で上下に動かす。離した所にいちばん近い大きさにする。つまみを押しただけなら、開く・たたむ
  let d = null; const top = () => S.getBoundingClientRect().bottom, room = () => document.body.clientHeight;
  H.addEventListener('pointerdown', e => { if(e.button || !G.offsetHeight || e.target.closest('button:not(.gp)')) return; d = { y: e.clientY, off: e.clientY - S.getBoundingClientRect().top, mv: false }; H.setPointerCapture(e.pointerId); });
  H.addEventListener('pointermove', e => { if(!d || !d.mv && Math.abs(e.clientY - d.y) < 6) return; if(!d.mv){ d.mv = true; if(isOne()) shut(); S.className = 'as-drag'; } S.style.height = Math.max(H.offsetHeight, Math.min(room() - 230, top() - e.clientY + d.off)) + 'px'; });
  const end = e => { if(!d) return; const mv = d.mv, h = S.offsetHeight, lo = H.offsetHeight, mid = room() * .44, hi = room() - 230; d = null; S.style.height = ''; if(mv) to(h < (lo + mid) / 2 ? 'min' : h < (mid + hi) / 2 ? 'mid' : 'max'); else if(e.type === 'pointerup') tap(); };
  const tap = () => { skip = true; setTimeout(() => skip = false, 400); to(!isOne() && size === 'mid' ? 'min' : 'mid'); }; let skip = false;
  H.addEventListener('pointerup', end); H.addEventListener('pointercancel', end); G.addEventListener('click', () => { if(!skip) tap(); skip = false; });   // キーボードと読み上げでは click だけが来る
  // 文章の答え。スマホのキーボードが出ている間は、残りの高さに画面を収め、問題と欄の両方を見せる（iPhone では、何もしないと画面ごと上へずれる）
  // その間は欄を1行だけにし（ans.css の body.kb）、いま書いている行を見せる。行の位置は、同じ幅の見えない写しで測る
  const line = () => { const t = document.activeElement; if(!document.body.classList.contains('kb') || !t || t.tagName !== 'TEXTAREA' || !B.contains(t)) return; const c = getComputedStyle(t), d = document.createElement('div'), e = document.createElement('span'); d.style.cssText = `position:fixed;left:-9999px;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:${c.overflowWrap};word-break:${c.wordBreak};box-sizing:content-box;width:${t.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)}px;font:${c.font};letter-spacing:${c.letterSpacing};line-height:${c.lineHeight}`; e.textContent = t.value.slice(t.selectionEnd) || '.'; d.append(t.value.slice(0, t.selectionEnd), e); document.body.append(d); const h = parseFloat(c.lineHeight); t.scrollTop = Math.round((e.getClientRects()[0].top - d.getBoundingClientRect().top) / h) * h; d.remove(); };
  document.addEventListener('selectionchange', () => requestAnimationFrame(line)); B.addEventListener('input', () => requestAnimationFrame(line));
  let last = null; const vv = window.visualViewport, fit = () => { const on = !!vv && B.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA' && innerHeight - vv.height > 120 && vv.scale < 1.05; document.body.classList.toggle('kb', on); document.body.style.bottom = on ? innerHeight - vv.height + 'px' : ''; if(on){ last = document.activeElement; scrollTo(0, 0); line(); } else if(last){ const t = last; last = null; setTimeout(() => { t.scrollTop = 0; if(t.isConnected) B.scrollTop += t.getBoundingClientRect().top - B.getBoundingClientRect().top - 44; }, 100); } };   // 閉じたら、書いていた欄を見せる
  if(vv) vv.addEventListener('resize', fit); B.addEventListener('focusin', () => setTimeout(fit, 300)); B.addEventListener('focusout', () => setTimeout(fit, 50));
  return { set, one, to, count, box: B, onShut: f => { shut = f; } };
})();
