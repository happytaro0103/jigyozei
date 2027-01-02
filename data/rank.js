/* 論点（要点の見出し）ごとの重要度と、問題がどの論点のものか。重要度の付け方は SPEC.md「重要度（A・B・C）」。
   A：過去9回の試験のうち、5回以上で出た論点、B：2〜4回出た論点と、3つ目に 1 を付けた論点（出た回数は少ないが、ほかの論点の前提になる基本）、C：それ以外
   1行が1つの論点で、並びは各分野の points と同じ：['出た回（過去問の id から k を除いたもの）', 'その論点の問題の id', 1]。出た回は、公表された過去問を読んで数えた。市販の教材のランクは使わない */
DATA.rank = { a: 5, b: 2, f: {
  shikumi: [
    ['73 72', 'shikumik2'],   // 1 会社に課される4つの割
    ['73 71 69', 'shikumik3 shikumiq2 shikumiq3 shikumiq4 shikumiq19 shikumiq20 shikumic6'],   // 2 事業の種類で分ける
    ['75 74 70 69', 'shikumik4 shikumik12 shikumiq1 shikumiq5 shikumiq18'],   // 3 外形標準課税の対象になる会社
    ['76', 'shikumik5 shikumik6 shikumiq7 shikumiq8 shikumiq9 shikumiq10 shikumiq21 shikumiq22 shikumiq23 shikumic2 shikumic3', 1],   // 4 資本金が1億円以下でも対象の会社
    ['', 'shikumiq24'],   // 5 100％子会社の決まりで、注意すること
    ['76 74', 'shikumik7 shikumiq6 shikumiq11 shikumiq25 shikumic1'],   // 6 いつの資本金で判定するか
    ['75', 'shikumik9 shikumiq12 shikumiq13 shikumiq26 shikumic4', 1],   // 7 課されない団体・事業
    ['75', 'shikumik15'],   // 8 鉱物の掘採と精錬
    ['75', 'shikumik8 shikumik13 shikumik14 shikumiq14 shikumiq27 shikumiq28 shikumic5', 1],   // 9 公益法人等と収益事業
    ['75 69', 'shikumik1 shikumik10 shikumik11 shikumiq15 shikumiq16 shikumiq17'],   // 10 どの県が、だれに課すか
  ],
  shotoku: [
    ['75 71 70', 'shotokuk1'],   // 1 所得割のもとになる額
    ['75 70', 'shotokuk2 shotokuk4 shotokuk14 shotokuq3 shotokuq6 shotokuq16 shotokuc2'],   // 2 法人税と違うところ
    ['76s 76 75 72 71 69', 'shotokuk3 shotokuq1 shotokuq2 shotokuc1'],   // 3 源泉徴収された所得税
    ['75 72 69', 'shotokuk5 shotokuk13 shotokuq4 shotokuq5 shotokuq17 shotokuq18 shotokuq19 shotokuc7'],   // 4 繰越欠損金
    ['70', 'shotokuq12 shotokuc6'],   // 5 医療法人
    ['', 'shotokuq7'],   // 6 いくつもの事業をする会社
    ['76 75 73 71 69', 'shotokuk6 shotokuk9 shotokuq8 shotokuq13 shotokuq20 shotokuq24 shotokuc3 shotokuc8'],   // 7 標準税率
    ['76 71', 'shotokuk7 shotokuk8 shotokuq9 shotokuq10 shotokuq11 shotokuq21 shotokuq22 shotokuc4 shotokuc5'],   // 8 区切りを使わない会社と、短い事業年度
    ['75', 'shotokuk12 shotokuq14 shotokuq15'],   // 9 端数と、税額から引くもの
    ['75', 'shotokuk10 shotokuk11 shotokuk15 shotokuk16 shotokuk17 shotokuq23 shotokuq25 shotokuq26 shotokuq27 shotokuq28 shotokuc9 shotokuc10'],   // 10 税額から引くものの、中身
  ],
  fukakachi: [
    ['76s 76 75 74 72 71 69', 'fukakachik1 fukakachiq1 fukakachic7 fukakachic10'],   // 1 付加価値割のもとになる額
    ['', 'fukakachik12 fukakachiq3 fukakachiq17', 1],   // 2 共通の決まり
    ['76s 76 75 74 72 71 69', 'fukakachik2 fukakachik10 fukakachiq2 fukakachiq16 fukakachic1'],   // 3 報酬給与額
    ['76s 75 74 72 71 69', 'fukakachik3 fukakachik11 fukakachiq4 fukakachiq5 fukakachiq6 fukakachiq18 fukakachic2 fukakachic3'],   // 4 派遣と出向
    ['76s 76 75 74 71 69', 'fukakachik4 fukakachik13 fukakachiq7 fukakachiq8 fukakachiq19 fukakachiq20 fukakachiq21 fukakachic4'],   // 5 純支払利子
    ['76s 76 75 74 71 69', 'fukakachik5 fukakachik14 fukakachiq9 fukakachiq10 fukakachiq11 fukakachiq22 fukakachiq23 fukakachic5'],   // 6 純支払賃借料
    ['76s 76 75 74 71 69', 'fukakachik6 fukakachiq12 fukakachiq13 fukakachiq25 fukakachic6'],   // 7 単年度損益
    ['76s 76 75 74 72 71 69', 'fukakachik7 fukakachiq14 fukakachiq24 fukakachic8'],   // 8 雇用安定控除
    ['76', 'fukakachik8 fukakachic9'],   // 9 給料を増やした会社の控除
    ['76s 75 74 69', 'fukakachik9 fukakachiq15 fukakachiq26'],   // 10 税率
  ],
  shihon: [
    ['', 'shihonk1 shihonq1', 1],   // 1 資本割のもとになる額
    ['74 73', 'shihonk2 shihonq2 shihonq15 shihonc1'],   // 2 足すもの・引くもの
    ['76s', 'shihonk3 shihonq3 shihonq4 shihonq16 shihonq17'],   // 3 無償減資を引ける条件
    ['76s 75 74 73 72 71 70 69', 'shihonk4 shihonq5 shihonq18'],   // 4 資本金と資本準備金の合計と比べる
    ['73', 'shihonk5 shihonq6 shihonq19 shihonc2'],   // 5 事業年度が1年より短いとき
    ['75 73', 'shihonk6 shihonq7 shihonq8 shihonq11 shihonq20 shihonq21 shihonc4'],   // 6 子会社の株を多く持つ会社
    ['75 73', 'shihonk7 shihonq9 shihonq10 shihonc3'],   // 7 株の割合を計算するときの注意
    ['73', 'shihonk8 shihonq12 shihonq13 shihonq22 shihonc5'],   // 8 とても大きい会社
    ['76s 73 72', 'shihonk11 shihonk12 shihonk13 shihonq23 shihonq24'],   // 9 いくつかの事業をする会社
    ['76s 75 73 69', 'shihonk9 shihonk10 shihonq14 shihonc6'],   // 10 計算の順番と税率
  ],
  bunkatsu: [
    ['76s 76 75 73 71', 'bunkatsuk1 bunkatsuq25 bunkatsuc6'],   // 1 県に分けるしくみ
    ['76 74 73 71 69', 'bunkatsuk2 bunkatsuq1 bunkatsuq2 bunkatsuq3 bunkatsuq15'],   // 2 事業ごとの分割基準
    ['76s 76 75 74 71 70 69', 'bunkatsuk4 bunkatsuq4 bunkatsuq5 bunkatsuq16 bunkatsuc1'],   // 3 事業所等の数
    ['76s 75 71 70 69', 'bunkatsuk3 bunkatsuk10 bunkatsuk11 bunkatsuq11 bunkatsuq20 bunkatsuc11'],   // 4 従業者の数
    ['76s 76 75 74 73 72 71 70 69', 'bunkatsuk5 bunkatsuk6 bunkatsuq6 bunkatsuq7 bunkatsuq8 bunkatsuq17 bunkatsuq18 bunkatsuq19 bunkatsuc2 bunkatsuc3 bunkatsuc10'],   // 5 途中でできた・なくなった事業所等
    ['76s 74 73 70 69', 'bunkatsuk12 bunkatsuq9 bunkatsuq10 bunkatsuq21 bunkatsuc4'],   // 6 大きい製造業の工場
    ['72', 'bunkatsuk7 bunkatsuq22 bunkatsuc7'],   // 7 固定資産の価額
    ['76s 73 72 70 69', 'bunkatsuk8 bunkatsuq12 bunkatsuq13 bunkatsuq23 bunkatsuc8'],   // 8 いくつもの事業をする会社
    ['76 75 72', 'bunkatsuk9 bunkatsuq14 bunkatsuq24 bunkatsuc5 bunkatsuc9'],   // 9 所得割の分け方と、端数
  ],
  shunyu: [
    ['', 'shunyuq1', 1],   // 1 収入割のもとになる額
    ['74 73 72 69', 'shunyuk1 shunyuk9 shunyuq2 shunyuq4 shunyuc1'],   // 2 電気・ガスの収入金額
    ['74', 'shunyuk2 shunyuq3 shunyuq15 shunyuq16 shunyuq17'],   // 3 電気・ガスで引くもの
    ['75 71 69', 'shunyuk3 shunyuq6 shunyuq9 shunyuq18 shunyuq19 shunyuc2 shunyuc3'],   // 4 生命保険会社の収入金額
    ['', 'shunyuk10 shunyuq5'],   // 5 生命保険は、受け取った年に入れる
    ['70', 'shunyuk5 shunyuq7 shunyuq20 shunyuc4'],   // 6 損害保険会社の収入金額
    ['70', 'shunyuk4 shunyuk14 shunyuq8 shunyuq21 shunyuq22 shunyuq27'],   // 7 損害保険の割合
    ['75 74 73 72 71 70 69', 'shunyuk6 shunyuk7 shunyuk13 shunyuq10 shunyuq11 shunyuq12 shunyuq24 shunyuq25 shunyuc5'],   // 8 税率
    ['72 71 69', 'shunyuk8 shunyuq13 shunyuq23 shunyuc6'],   // 9 県への分け方
    ['73 72 69', 'shunyuk11 shunyuk12 shunyuq14 shunyuq26'],   // 10 ほかの事業もしているとき
  ],
  kokugai: [
    ['75 71 70', 'kokugaik1 kokugaik11 kokugaiq1 kokugaiq24'],   // 1 国外の分には課さない
    ['', 'kokugaik9 kokugaiq2 kokugaiq18', 1],   // 2 国外の支店などとは
    ['76s 76 74 72 70', 'kokugaik2 kokugaiq3 kokugaiq16 kokugaic1'],   // 3 国外の所得を求める2つの方法
    ['76s 73 70', 'kokugaik3 kokugaiq4 kokugaiq5 kokugaiq6 kokugaiq17 kokugaic2'],   // 4 従業者の数え方
    ['72 70', 'kokugaik4 kokugaiq7 kokugaiq8 kokugaiq19 kokugaic3 kokugaic7'],   // 5 外国で納めた税
    ['76 74', 'kokugaik10 kokugaik12 kokugaiq12 kokugaiq22 kokugaiq23 kokugaic5'],   // 6 付加価値割と雇用安定控除
    ['73 70', 'kokugaik5 kokugaik6 kokugaiq9 kokugaiq10 kokugaiq11 kokugaiq20 kokugaiq21 kokugaic4'],   // 7 資本割は、付加価値額の割合を使う
    ['73', 'kokugaiq13'],   // 8 資本割の計算の順番
    ['76s 72 70 69', 'kokugaik7 kokugaik8 kokugaiq14 kokugaiq15 kokugaiq25 kokugaiq26 kokugaic6'],   // 9 外国の会社と、国外に事務所がある個人
    ['', 'kokugaik13 kokugaik14 kokugaiq27 kokugaiq28', 1],   // 10 恒久的施設とは
  ],
  kojin: [
    ['76s 75 70 69', 'kojink1 kojink2 kojinq1 kojinq2'],   // 1 個人の事業税とは
    ['76s 76 74 73', 'kojink10 kojink11 kojinq16'],   // 2 課される事業は3種類
    ['76s 76 75 74', 'kojink6 kojink7 kojinq3 kojinq4 kojinq17 kojinq20 kojinq21 kojinc2 kojinc3'],   // 3 課されない事業
    ['76s 76 74 73 71', 'kojink8 kojinq5 kojinq6 kojinq7 kojinq18 kojinq19'],   // 4 貸付けと駐車場の目安
    ['76s 74 72 71 69', 'kojink3 kojink5 kojink12 kojinq11 kojinq12 kojinq22 kojinq23 kojinc5'],   // 5 所得の計算
    ['72 70 69', 'kojink4 kojinq8 kojinq9 kojinq10 kojinq15 kojinc1 kojinc4'],   // 6 所得税と違うところ
    ['71 69', 'kojinq13 kojinc6'],   // 7 途中でやめた年
    ['69', 'kojink9 kojinq14 kojinq24 kojinq25'],   // 8 所得はだれが決めるか
  ],
  kojo: [
    ['72', 'kojok1 kojoq15 kojoc6', 1],   // 1 引く順番
    ['76s 76 75 74 73 72 71 70', 'kojok2 kojok9 kojoq6 kojoq17 kojoq18 kojoc2'],   // 2 青色申告の人の専従者
    ['76s 76 75 74 73 71', 'kojok3 kojok10 kojoq2 kojoq3 kojoq5 kojoq19 kojoq20'],   // 3 「専ら従事」とは
    ['75 72', 'kojok4 kojoq1 kojoq4 kojoq16 kojoc1'],   // 4 青色申告でない人の専従者
    ['76 74 72 71', 'kojok5 kojoq7 kojoq9 kojoc3'],   // 5 損失の繰越し（青色申告）
    ['76s 72', 'kojok6 kojoq8 kojoq23'],   // 6 災害の損失の繰越し
    ['74 72', 'kojok7 kojok11 kojoq10 kojoq12 kojoq24 kojoq25 kojoc4'],   // 7 譲渡損失
    ['72 71', 'kojok12 kojoq22'],   // 8 譲渡損失の繰越し
    ['76s 76 74 73 72 71 70', 'kojok8 kojoq13 kojoq14 kojoq26 kojoq27 kojoc5'],   // 9 事業主控除
    ['', 'kojoq11 kojoq21'],   // 10 申告が条件になるもの
  ],
  fuka: [
    ['', '', 1],   // 1 税額が出るまで
    ['76s 76 74 73 71 70', 'fukak1 fukak2 fukaq1 fukaq2 fukaq3 fukaq4 fukaq16 fukaq17 fukac1'],   // 2 標準税率
    ['76s 76 74 73 71', 'fukak3 fukaq5 fukaq6 fukaq18 fukac2'],   // 3 税率が違う事業をしているとき
    ['76s 76 74 73 71', 'fukak4 fukaq7 fukac4'],   // 4 県への分け方
    ['76s 76 74 73 71', 'fukaq8 fukaq20 fukaq21 fukaq26 fukac3'],   // 5 従業者の数え方
    ['74', 'fukaq15 fukaq22 fukac5'],   // 6 端数
    ['76s 70', 'fukak5 fukaq9 fukaq10 fukaq27'],   // 7 納め方と納める時期
    ['76s', 'fukak6 fukak7 fukak10 fukak12 fukaq11 fukaq19 fukaq25'],   // 8 申告
    ['', 'fukak9 fukaq23 fukaq24'],   // 9 所得を決めるもと
    ['76s 71', 'fukak8 fukaq12 fukaq13 fukaq14 fukac6'],   // 10 事業をやめたとき
    ['', 'fukak11'],   // 11 納めるのが遅れたとき・減らせるとき
  ],
  shinkoku: [
    ['76s 74 70', 'shinkokuk1'],   // 1 会社は自分で申告して納める
    ['76s 74', 'shinkokuq1 shinkokuq2 shinkokuq18 shinkokuc1'],   // 2 確定申告の期限
    ['74', 'shinkokuk2 shinkokuk3 shinkokuk13 shinkokuq3 shinkokuq16'],   // 3 期限を延ばせるとき
    ['74', 'shinkokuk14 shinkokuk15 shinkokuq4 shinkokuq5 shinkokuq15 shinkokuq17'],   // 4 延長の手続と、通算法人
    ['76s 76 71', 'shinkokuk4 shinkokuq6 shinkokuq22 shinkokuc2'],   // 5 中間申告：予定申告
    ['76s 71', 'shinkokuk5 shinkokuq7 shinkokuq23 shinkokuc3'],   // 6 中間申告：仮決算
    ['76s', 'shinkokuk9 shinkokuq8 shinkokuq9 shinkokuq20 shinkokuq21'],   // 7 中間申告がいらない会社
    ['76s 71', 'shinkokuk6 shinkokuq10'],   // 8 中間申告を出さなかったとき
    ['76s 76 71 70', 'shinkokuk12 shinkokuq11 shinkokuc5'],   // 9 中間申告と、2つ以上の県
    ['76s 70', 'shinkokuk10 shinkokuq24'],   // 10 合併した会社の予定申告
    ['76s', 'shinkokuk11 shinkokuq19'],   // 11 グループ通算の会社の中間申告
    ['', 'shinkokuq25 shinkokuc4', 1],   // 12 確定申告で納める額
    ['76 71', 'shinkokuk7 shinkokuq12 shinkokuq13 shinkokuq26 shinkokuc6'],   // 13 清算中の会社
    ['76s 74', 'shinkokuk8 shinkokuk16 shinkokuk17 shinkokuq14 shinkokuq27 shinkokuq28'],   // 14 電子申告
  ],
  entai: [
    ['', '', 1],   // 1 申告を直す・遅れて出す
    ['73', 'entaik1 entaiq1 entaic2'],   // 2 期限後申告
    ['73', 'entaik2 entaiq3'],   // 3 修正申告
    ['73', 'entaik3 entaik4 entaik10 entaiq2 entaiq4 entaiq5 entaiq6 entaiq27'],   // 4 更正の請求
    ['73', 'entaik11 entaiq28'],   // 5 県への分け方をまちがえたとき
    ['76 72', 'entaik5 entaik24 entaiq7 entaiq18 entaiq37 entaic4'],   // 6 延滞金の割合
    ['76', 'entaik12 entaik23 entaiq8 entaiq9 entaiq16'],   // 7 低い割合が使える期間
    ['76', 'entaik6 entaiq10 entaic3'],   // 8 延滞金を数えない期間
    ['76', 'entaik9'],   // 9 税額を減らす更正の後に、修正申告をしたとき
    ['72', 'entaik13 entaiq17 entaic1'],   // 10 延滞金の計算
    ['', 'entaik21 entaiq11 entaiq19 entaiq20 entaic5'],   // 11 加算金：申告が足りなかった
    ['', 'entaik7 entaiq12 entaiq21 entaiq22 entaic6'],   // 12 加算金：申告しなかった
    ['', 'entaiq13 entaiq23'],   // 13 重加算金
    ['72', 'entaik8 entaik14 entaik15 entaik16 entaiq14 entaiq15 entaiq24 entaiq25 entaiq26'],   // 14 徴収の猶予
    ['', 'entaik17 entaik18 entaiq29 entaiq30 entaiq31'],   // 15 知事がする更正と決定
    ['', 'entaik19 entaik20 entaiq32 entaiq33 entaiq34'],   // 16 更正・決定ができる期間と、時効
    ['', 'entaik22 entaiq35 entaiq36'],   // 17 納めすぎた税金を返す
  ],
  sosoku: [
    ['', 'sosokuq18'],   // 1 総則とは
    ['', 'sosokuk1 sosokuk2 sosokuq1 sosokuq2'],   // 2 納める義務を引き継ぐ
    ['', 'sosokuk3 sosokuq3 sosokuq4'],   // 3 連帯して納める
    ['', 'sosokuk4 sosokuq5'],   // 4 第二次納税義務とは
    ['', 'sosokuk5 sosokuq6 sosokuq7 sosokuq8'],   // 5 第二次納税義務を負う人
    ['', 'sosokuk6 sosokuq9 sosokuq10'],   // 6 書類を届ける
    ['', 'sosokuk7 sosokuq11 sosokuq12'],   // 7 督促と差押え
    ['', 'sosokuk8 sosokuq13'],   // 8 換価の猶予
    ['', 'sosokuk9 sosokuq14'],   // 9 滞納処分の停止
    ['', 'sosokuk10 sosokuq15 sosokuq16'],   // 10 審査請求
    ['', 'sosokuk11 sosokuq17'],   // 11 県の調査
  ]
},
// 資料から計算する総合問題の、中心になる論点（1〜3個。分野の id と、要点の番号）。いちばん高い重要度を使う。文で書く総合問題は、小問ごとの暗記カードの論点から自動で決まるので、ここには書かない
s: {
  shikumis1: 'shikumi2 shikumi3 shikumi4',
  shotokus1: 'shotoku3 shotoku4 shotoku10',
  shotokus2: 'shotoku4 shotoku7 shotoku10',
  fukakachis1: 'fukakachi3 fukakachi6 fukakachi8',
  shihons1: 'shihon2 shihon4 shihon6',
  bunkatsus1: 'bunkatsu1 bunkatsu4 bunkatsu6',
  bunkatsus2: 'fukakachi3 fukakachi4 bunkatsu4',
  shunyus1: 'shunyu4 shunyu9',
  shunyus2: 'shunyu2 shunyu8 shunyu9',
  kokugais1: 'kokugai3 kokugai6 kokugai7',
  kojins1: 'kojin4 kojin5 kojin6',
  kojos1: 'kojo2 kojo5 kojo9',
  fukas1: 'fuka3 fuka4 fuka5',
  shinkokus1: 'shinkoku5 shinkoku9 bunkatsu5',
  entais1: 'entai6 entai10 entai11'
} };
