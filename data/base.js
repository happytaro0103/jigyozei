// 科目の名前と、この科目だけの文、分野の一覧。画面と動き（app.js）は学習アプリで同じものを使い、科目で変わるものは、すべてここと data/ の中身に書く。
'use strict';
DATA.sub = {
  key: 'jigyozei', name: '事業税',   // key:住所と、学習記録の名前（localStorage）。公開した後は変えない
  intro: { to: '事業税が初めての方', list: 'だれが、だれに納める税金か', what: '事業税がどんな税金かから、税額が出るまでの流れまで', mins: 5 },   // 「はじめに」の案内。what は「◯◯を、4つの短い章で学べます」と続く
  sep: true,   // 計算は時間がかかるので、復習で、ほかの問題と分けて出す（STUDY.md「計算の復習」）
  ground: 'すべての分野の土台',   // 出題の回数（out）を付けない分野に出す文
  rounds: 9, nine: '過去9回：第69回〜第76回と、第76回の再試験',
  mins: 120, points: '配点は、第一問（理論）が50点、第二問（計算）が50点です。第69回だけは、理論が55点、計算が45点でした。', unit: '円', pick: '言葉',   // 試験の時間、配点、自作の総合問題の金額の単位、過去問で記号から選ぶもの
  about: [   // 「このアプリについて」に出す文
    '解説と問題は、地方税法と、総務省の通知などをもとに独自に作りました。誤りがある場合があります。',
    '次の試験のときに施行されている見込みの法令に合わせています。試験で使う法令の基準日は、公告で必ず確かめてください。'],
  links: [['e-Gov法令検索 地方税法', 'https://laws.e-gov.go.jp/law/325AC0000000226'], ['国税庁 税理士試験', 'https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/zeirishi.htm']]
};
DATA.fields = [   // 学ぶ順に並べる。step は、1 基礎・2 標準・3 応用。中身のファイルがない分野は「準備中」になる
  { id: 'shikumi', name: '事業税のしくみ', step: 1 },
  { id: 'shotoku', name: '所得割', step: 1, out: 8 },
  { id: 'fukakachi', name: '付加価値割', step: 1, out: 9 },
  { id: 'shihon', name: '資本割', step: 1, out: 8 },
  { id: 'bunkatsu', name: '分割基準', step: 1, out: 9 },
  { id: 'shunyu', name: '収入割', step: 2, out: 7 },
  { id: 'kokugai', name: '国外に支店がある会社', step: 2, out: 8 },
  { id: 'kojin', name: '個人の所得', step: 2, out: 9 },
  { id: 'kojo', name: '個人の控除', step: 2, out: 8 },
  { id: 'fuka', name: '個人の税額と納付', step: 2, out: 6 },
  { id: 'shinkoku', name: '申告と納付', step: 3, out: 5 },
  { id: 'entai', name: '期限後・修正・延滞金', step: 3, out: 3 }
];
