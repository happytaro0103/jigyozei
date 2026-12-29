// 答えの欄。問題を画面に出したまま、下から引き上げて答えを入れる。学習アプリで同じものを使う（ans.css と組）。
// 大きさは、min：見出しだけ、mid：半分、max：広げる。電卓を開いている間は one：入れている欄だけを1行で出す。
'use strict';
const Ans = (() => {
  const $ = s => document.querySelector(s), S = document.createElement('section'); S.id = 'asheet'; S.hidden = true; S.setAttribute('aria-label', '答え');
  S.innerHTML = `<div class="ah"><button class="gp" type="button"><i></i></button><b id="at"></b><span class="m" id="ac"></span><button class="tx" id="aj" data-act="ajump" hidden></button><button class="btn sub" id="ao" type="button">答えを入れる</button></div>
<div class="ar"><button class="btn sub" data-act="amove:-1" aria-label="前の答えの欄">‹</button><div id="ab"></div><button class="btn sub" data-act="amove:1" aria-label="次の答えの欄">›</button></div>`;
  document.querySelector('#act').before(S);
  const B = $('#ab'), H = $('.ah'), G = $('.gp'); let size = 'min', key = '', hold = false, shut = () => {};
  const isOne = () => S.classList.contains('as-one');
  const paint = one => { S.className = 'as-' + (one ? 'one' : size); const open = one || size !== 'min'; G.setAttribute('aria-expanded', open); G.setAttribute('aria-label', open ? '答えの欄をたたむ' : '答えの欄を開く'); };
  // o：{ key: 問題の名前（変わったら size に戻す）, size, t: 見出し, html: 中身, open: 開くボタンの名前 }。なければ隠す
  function set(o){ S.hidden = !o; if(!o){ B.innerHTML = key = ''; return; } const y = B.scrollTop, same = o.key === key; if(!same){ key = o.key; if(!hold) size = o.size; } hold = false; $('#at').textContent = o.t; $('#ao').textContent = o.open || '答えを入れる'; $('#ac').textContent = ''; B.innerHTML = o.html; paint(); B.scrollTop = same ? y : 0; }
  // 下のメニューの所に出すボタン（#act に入れる）。mv：1回分を通すときの、前と次の問題 [[画面, 名前], …]。端は空。at：何問目か。act：最後の問題で、「次の問題」の代わりに出すボタン
  const bar = (mv, at, act) => { if(!mv) return act || ''; const b = i => `<button class="btn sub" data-act="${mv[i] ? 'amv:' + mv[i][0] : ''}" aria-label="${i ? '次' : '前'}の問題${mv[i] ? '（' + mv[i][1] + '）' : ''}"${mv[i] ? '' : ' disabled'}>${i ? '次の問題 ›' : '‹ 前の問題'}</button>`; return `<div class="row mvr">${b(0)}${act || `<span class="m">${at}</span>${b(1)}`}</div>`; };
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
  // iPhone では、キーボードが出たことの知らせが来なかったり、innerHeight も一緒に縮んだり、後から画面が上へずれたりする。
  // そこで、書いている間は見えている範囲（visualViewport）を続けて調べ、画面をいつもその範囲に合わせる。比べる高さは、書いていないときの高さ
  let last = null, tm = 0, t0 = 0, kbH = 0; const vv = window.visualViewport, full = {}, st = document.body.style, touch = matchMedia('(pointer:coarse)');
  const wr = () => { const t = document.activeElement; return t && t.tagName === 'TEXTAREA' && B.contains(t) ? t : null; };
  const fit = () => {
    const t = wr(), w = innerWidth, h = vv.height, z = vv.scale < 1.05; if(!t && !last && z) full[w] = Math.max(full[w] || 0, h);
    const gap = (full[w] || innerHeight) - h, real = z && gap > 120, soon = touch.matches && Date.now() - t0 < 1200, on = !!t && z && (real || soon), was = document.body.classList.contains('kb'); if(on && real) kbH = gap;
    document.body.classList.toggle('kb', on);
    if(on){ const g = real ? h : h - (kbH || h * .5), y = Math.max(0, vv.offsetTop) + 'px', x = g + 'px'; last = t; if(st.top !== y) st.top = y; if(st.height !== x){ st.height = x; st.bottom = 'auto'; } if(!was) line(); }   // soon：キーボードが出きる前に、先に縮めておく
    else { st.top = st.height = st.bottom = ''; if(was){ scrollTo(0, 0); const e = t || last; e.style.height = 'auto'; e.style.height = e.scrollHeight + 2 + 'px'; } if(!t && last){ const e = last; last = null; setTimeout(() => { e.scrollTop = 0; if(e.isConnected && !wr()) B.scrollTop += e.getBoundingClientRect().top - B.getBoundingClientRect().top - 44; }, 100); } }   // 閉じたら、書いていた欄を見せる
    if(!t && tm){ clearInterval(tm); tm = 0; }
  };
  if(vv){ fit(); for(const n of ['resize', 'scroll']) vv.addEventListener(n, fit); B.addEventListener('focusin', () => { if(!wr()) return; if(!tm){ t0 = Date.now(); tm = setInterval(fit, 100); } fit(); }); B.addEventListener('focusout', () => setTimeout(fit, 50)); }
  // 問いごとの欄。hs：問いの見出し（['⑴','⑵'] か ['問1','問2']）。記録は、見出しを付けた1つの答案のまま（採点も同じ）。欄の中の行が見出しと同じ形で始まるときは、頭に「・」を付けて区別する
  const Z = n => `[${n}${String.fromCharCode(0xff10 + +n)}]`, kd = h => h[0] === '問', hd = (h, n) => RegExp('^\\s*' + (kd(h) ? `問\\s*${n}` : `(?:[${n === '[1-9１-９]' ? '⑴-⑼' : h}]|[(（]${n}[)）])`)), any = h => hd(h, '[1-9１-９]'), num = h => String(kd(h) ? +h.slice(1) : h.charCodeAt(0) - 0x2473);
  const cut = (s, hs) => { const o = hs.map(() => []); let k = 0; const R = hs.map(h => hd(h, Z(num(h)))), A = any(hs[0]); (s || '').split('\n').forEach(l => { const i = R.findIndex(r => r.test(l)); if(i >= 0){ k = i; l = l.replace(R[i], '').replace(/^[ 　]/, ''); } else if(l[0] === '・' && A.test(l.slice(1))) l = l.slice(1); if(i >= 0 || o[k].length || l) o[k].push(l); }); return o.map(a => a.join('\n')); };
  const paste = (v, hs) => v.some(x => x.trim()) ? hs.map((h, i) => h + '　' + v[i].split('\n').map((l, j) => j && any(h).test(l) ? '・' + l : l).join('\n')).join('\n') : '';
  const boxes = () => [...B.querySelectorAll('[data-h]')], heads = () => boxes().map(t => t.dataset.h);
  const parts = { cut, paste, join: () => paste(boxes().map(t => t.value), heads()), fill: s => cut(s, heads()).forEach((v, i) => { boxes()[i].value = v; }), html: (hs, s, w) => cut(s, hs).map((v, i) => `<div class="wq"><p class="m">${hs[i]}の${w}</p><textarea id="w${i}" data-w="${i}" data-h="${hs[i]}" maxlength="${Math.floor(19000 / hs.length)}" aria-label="${hs[i]}の${w}">\n${v.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea></div>`).join('') };
  // 欄を押すと、問題文をその問いまで動かす。⑴は、「問1」の行より後にあるものを問いとみる
  B.addEventListener('focusin', e => { const t = e.target, h = t.dataset.h; if(h) setTimeout(() => { const m = $('#main'), a = [...m.querySelectorAll('.intro p,.doc p')], x = e => e.textContent.trim(), from = kd(h) ? 0 : a.map(e => /^問\d/.test(x(e))).lastIndexOf(true) + 1, l = a.slice(from).filter(e => x(e).startsWith(h)), p = kd(h) ? l.at(-1) : l[0]; if(p && document.activeElement === t) m.scrollTop += p.getBoundingClientRect().top - m.getBoundingClientRect().top - 16; }, 380); });
  return { bar, hold: () => { hold = true; }, parts, set, one, to, count, box: B, onShut: f => { shut = f; } };
})();
