'use strict';

// ===== クイズデータ（全55問） =====
const quizData = [
    // --- 元の5問 ---
    {
        question: '世界で最も面積が広い国はどこですか？',
        choices: ['カナダ', 'アメリカ', 'ロシア', '中国'],
        answer: 2,
        explanation: '正解は「ロシア」です。約1,710万km²で世界最大の国土を持ちます。'
    },
    {
        question: '人間の体の中で最も大きな臓器はどれですか？',
        choices: ['肝臓', '肺', '心臓', '皮膚'],
        answer: 3,
        explanation: '正解は「皮膚」です。成人では約1.6〜1.8m²の面積を持ち、体の臓器の中で最大です。'
    },
    {
        question: '次のうち、太陽系に属さない天体はどれですか？',
        choices: ['冥王星', 'エウロパ', 'ガニメデ', 'アンドロメダ'],
        answer: 3,
        explanation: '正解は「アンドロメダ」です。アンドロメダは約250万光年離れた銀河（アンドロメダ銀河）であり、太陽系には属しません。'
    },
    {
        question: '「モナ・リザ」を描いた芸術家は誰ですか？',
        choices: ['ミケランジェロ', 'レオナルド・ダ・ヴィンチ', 'ラファエロ', 'サンドロ・ボッティチェリ'],
        answer: 1,
        explanation: '正解は「レオナルド・ダ・ヴィンチ」です。16世紀初頭に描かれ、現在はフランスのルーヴル美術館に所蔵されています。'
    },
    {
        question: '日本で一番高い山は富士山ですが、2番目に高い山はどれですか？',
        choices: ['北岳', '奥穂高岳', '槍ヶ岳', '間ノ岳'],
        answer: 0,
        explanation: '正解は「北岳」です。標高3,193mで山梨県にあり、富士山（3,776m）に次ぐ日本第2位の高峰です。'
    },
    // --- 追加50問 ---
    // 地理
    {
        question: '世界で最も深い湖はどれですか？',
        choices: ['カスピ海', 'スペリオル湖', 'バイカル湖', 'タンガニーカ湖'],
        answer: 2,
        explanation: '正解は「バイカル湖」です。ロシアのシベリアに位置し、最大深度は約1,642mで世界最深の湖です。'
    },
    {
        question: 'アフリカ大陸の最高峰はどれですか？',
        choices: ['ケニア山', 'キリマンジャロ', 'エルゴン山', 'ルウェンゾリ山'],
        answer: 1,
        explanation: '正解は「キリマンジャロ」です。タンザニアに位置し、標高5,895mでアフリカ最高峰です。'
    },
    {
        question: '世界最小の国はどれですか？',
        choices: ['モナコ', 'サンマリノ', 'リヒテンシュタイン', 'バチカン市国'],
        answer: 3,
        explanation: '正解は「バチカン市国」です。面積約0.44km²で、ローマ市内に位置する世界最小の独立国家です。'
    },
    {
        question: 'オーストラリアの首都はどこですか？',
        choices: ['シドニー', 'メルボルン', 'ブリスベン', 'キャンベラ'],
        answer: 3,
        explanation: '正解は「キャンベラ」です。シドニーとメルボルンの争いを避けるため中間地点に建設された計画都市で、1927年に首都となりました。'
    },
    {
        question: '世界で最も長い山脈はどれですか？',
        choices: ['ヒマラヤ山脈', 'ロッキー山脈', 'アルプス山脈', 'アンデス山脈'],
        answer: 3,
        explanation: '正解は「アンデス山脈」です。南アメリカ大陸の西側を縦断し、全長約7,000kmで世界最長の山脈です。'
    },
    {
        question: 'スエズ運河が位置する国はどこですか？',
        choices: ['イスラエル', 'ヨルダン', 'サウジアラビア', 'エジプト'],
        answer: 3,
        explanation: '正解は「エジプト」です。地中海と紅海を結ぶ全長約193kmの運河で、1869年に開通しました。'
    },
    {
        question: '南アメリカで最も人口が多い国はどこですか？',
        choices: ['アルゼンチン', 'コロンビア', 'ペルー', 'ブラジル'],
        answer: 3,
        explanation: '正解は「ブラジル」です。約2億1,000万人（2023年時点）の人口を擁し、南アメリカ最大の国でもあります。'
    },
    {
        question: '日本の最西端に位置する島はどれですか？',
        choices: ['対馬', '壱岐', '与那国島', '石垣島'],
        answer: 2,
        explanation: '正解は「与那国島」です。沖縄県に属し、東経122度55分に位置する日本最西端の島です。'
    },
    {
        question: '地球の表面積のうち、海が占める割合はおよそどのくらいですか？',
        choices: ['約51%', '約61%', '約71%', '約81%'],
        answer: 2,
        explanation: '正解は「約71%」です。地球の表面積のうち約3億6,100万km²が海洋で、陸地は約29%に過ぎません。'
    },
    // 科学
    {
        question: '元素記号「Fe」は何の元素ですか？',
        choices: ['フッ素', '鉄', 'フランシウム', 'フェルミウム'],
        answer: 1,
        explanation: '正解は「鉄」です。ラテン語のFerrum（フェルム）が語源で、元素番号26番の元素です。'
    },
    {
        question: '光合成で植物が放出する気体はどれですか？',
        choices: ['二酸化炭素', '窒素', '酸素', '水蒸気'],
        answer: 2,
        explanation: '正解は「酸素」です。植物は光エネルギーを使って水と二酸化炭素から有機物（糖）を合成し、酸素を放出します。'
    },
    {
        question: '人体に含まれる染色体の本数は何本ですか？',
        choices: ['23本', '44本', '46本', '48本'],
        answer: 2,
        explanation: '正解は「46本」です。23対46本の染色体を持ち、そのうち1対が性染色体（男性XY・女性XX）です。'
    },
    {
        question: '電気抵抗の単位はどれですか？',
        choices: ['ボルト（V）', 'アンペア（A）', 'ワット（W）', 'オーム（Ω）'],
        answer: 3,
        explanation: '正解は「オーム（Ω）」です。ドイツの物理学者ゲオルク・オームにちなんで命名されました。'
    },
    {
        question: 'ノーベル賞を創設したアルフレッド・ノーベルが発明したものはどれですか？',
        choices: ['電球', '電話', 'ダイナマイト', '蒸気機関'],
        answer: 2,
        explanation: '正解は「ダイナマイト」です。ノーベルは1867年にダイナマイトを発明し、その特許収入を基金としてノーベル賞が創設されました。'
    },
    {
        question: '地球から月までの平均距離はおよそ何万kmですか？',
        choices: ['約19万km', '約28万km', '約38万km', '約48万km'],
        answer: 2,
        explanation: '正解は「約38万km」です。正確には約384,400kmで、光の速さで約1.3秒かかる距離です。'
    },
    {
        question: '元素記号「Na」は何の元素ですか？',
        choices: ['ニッケル', 'ネオン', 'ナトリウム', '窒素'],
        answer: 2,
        explanation: '正解は「ナトリウム」です。ラテン語のNatriumが語源で、食塩（NaCl）の成分として知られています。'
    },
    {
        question: '人体を構成する元素として最も多いものはどれですか？',
        choices: ['炭素', '水素', '窒素', '酸素'],
        answer: 3,
        explanation: '正解は「酸素」です。体重の約65%を酸素が占めており、水分（H₂O）や有機物の構成要素として体内に大量に存在します。'
    },
    {
        question: '音の速さ（空気中・常温）はおよそ何m/sですか？',
        choices: ['約34m/s', '約170m/s', '約340m/s', '約680m/s'],
        answer: 2,
        explanation: '正解は「約340m/s」です。光の速さ（約30万km/s）に比べてはるかに遅く、雷の後に音が遅れて聞こえるのはこのためです。'
    },
    // 歴史・文化
    {
        question: '第二次世界大戦が終結した年はいつですか？',
        choices: ['1943年', '1944年', '1945年', '1946年'],
        answer: 2,
        explanation: '正解は「1945年」です。ヨーロッパでは5月に、アジア・太平洋では8月に終結しました。'
    },
    {
        question: '「ハムレット」を書いた作家は誰ですか？',
        choices: ['チョーサー', 'ミルトン', 'シェイクスピア', 'ディケンズ'],
        answer: 2,
        explanation: '正解は「シェイクスピア」です。ウィリアム・シェイクスピアが17世紀初頭に書いた悲劇で、世界で最も有名な戯曲の一つです。'
    },
    {
        question: 'フランス革命が起きた年はいつですか？',
        choices: ['1776年', '1789年', '1804年', '1815年'],
        answer: 1,
        explanation: '正解は「1789年」です。バスティーユ牢獄の襲撃（7月14日）が始まりとされ、自由・平等・博愛の理念を掲げた革命です。'
    },
    {
        question: 'アメリカの独立宣言が採択された年はいつですか？',
        choices: ['1773年', '1775年', '1776年', '1783年'],
        answer: 2,
        explanation: '正解は「1776年」です。1776年7月4日にフィラデルフィアで採択され、この日がアメリカ独立記念日となっています。'
    },
    {
        question: 'ベルリンの壁が崩壊した年はいつですか？',
        choices: ['1985年', '1987年', '1989年', '1991年'],
        answer: 2,
        explanation: '正解は「1989年」です。1989年11月9日に崩壊し、翌年1990年にドイツ再統一が実現しました。'
    },
    {
        question: '日本の明治維新が始まった年はいつですか？',
        choices: ['1858年', '1863年', '1868年', '1871年'],
        answer: 2,
        explanation: '正解は「1868年」です。明治天皇のもとで江戸幕府が終わり、近代国家としての歩みが始まりました。'
    },
    {
        question: '日本で最初の武家政権はどれですか？',
        choices: ['室町幕府', '鎌倉幕府', '江戸幕府', '平家政権'],
        answer: 1,
        explanation: '正解は「鎌倉幕府」です。1185年（または1192年）に源頼朝が開いた日本初の本格的な武家政権です。'
    },
    {
        question: 'ルネサンスが最初に起こった国はどこですか？',
        choices: ['フランス', 'スペイン', 'ドイツ', 'イタリア'],
        answer: 3,
        explanation: '正解は「イタリア」です。14〜15世紀にフィレンツェを中心に始まり、古代ギリシャ・ローマ文化の復興運動として広まりました。'
    },
    {
        question: '日本の元号「令和」が始まった年はいつですか？',
        choices: ['2017年', '2018年', '2019年', '2020年'],
        answer: 2,
        explanation: '正解は「2019年」です。2019年5月1日に天皇が即位し、元号が平成から令和に改められました。'
    },
    {
        question: '「老子」「荘子」で知られる中国の思想はどれですか？',
        choices: ['儒家', '法家', '墨家', '道家'],
        answer: 3,
        explanation: '正解は「道家」です。老子・荘子を中心とする思想で、自然に従った生き方（無為自然）を説いています。'
    },
    // 政治・経済
    {
        question: 'SDGs（持続可能な開発目標）の目標数はいくつですか？',
        choices: ['12', '15', '17', '20'],
        answer: 2,
        explanation: '正解は「17」です。2015年の国連サミットで採択され、2030年までに達成すべき17の目標が設定されています。'
    },
    {
        question: '国連安全保障理事会の常任理事国は何か国ですか？',
        choices: ['3か国', '4か国', '5か国', '6か国'],
        answer: 2,
        explanation: '正解は「5か国」です。アメリカ・イギリス・フランス・ロシア・中国の5か国が常任理事国として拒否権を持ちます。'
    },
    {
        question: '日本の中央銀行の名称はどれですか？',
        choices: ['日本財務銀行', '日本銀行', '日本中央銀行', '東京銀行'],
        answer: 1,
        explanation: '正解は「日本銀行」です。1882年に設立された日本唯一の中央銀行で、通貨の発行や金融政策を担当します。'
    },
    {
        question: 'GDPの正式名称はどれですか？',
        choices: ['国家総資産', '国内総生産', '国民総所得', '国内純生産'],
        answer: 1,
        explanation: '正解は「国内総生産」です。Gross Domestic Productの略で、国内で一定期間に生産された財・サービスの付加価値の合計です。'
    },
    {
        question: 'パリ協定が採択された年はいつですか？',
        choices: ['2012年', '2013年', '2015年', '2017年'],
        answer: 2,
        explanation: '正解は「2015年」です。フランス・パリで開催されたCOP21で採択された、気候変動に関する国際的な枠組みです。'
    },
    {
        question: '日本の衆議院議員の任期は何年ですか？',
        choices: ['2年', '3年', '4年', '6年'],
        answer: 2,
        explanation: '正解は「4年」です。ただし任期満了前に解散されることが多く、実際には4年を全うするケースはまれです。'
    },
    {
        question: '日本国憲法が施行された年はいつですか？',
        choices: ['1945年', '1946年', '1947年', '1948年'],
        answer: 2,
        explanation: '正解は「1947年」です。1946年11月3日に公布され、1947年5月3日に施行されました。'
    },
    {
        question: '日本国憲法の三大原則に含まれないものはどれですか？',
        choices: ['基本的人権の尊重', '国民主権', '平和主義', '議院内閣制'],
        answer: 3,
        explanation: '正解は「議院内閣制」です。日本国憲法の三大原則は「国民主権」「基本的人権の尊重」「平和主義」の3つです。'
    },
    {
        question: '世界保健機関（WHO）の本部がある都市はどこですか？',
        choices: ['ニューヨーク', 'パリ', 'ジュネーブ', 'ウィーン'],
        answer: 2,
        explanation: '正解は「ジュネーブ」です。スイスのジュネーブに本部を置き、国際的な公衆衛生の改善を目的として1948年に設立されました。'
    },
    {
        question: '世界貿易機関（WTO）の本部がある都市はどこですか？',
        choices: ['ブリュッセル', 'ニューヨーク', 'ジュネーブ', 'ロンドン'],
        answer: 2,
        explanation: '正解は「ジュネーブ」です。スイスのジュネーブに本部を置き、国際貿易のルール作りや貿易紛争解決を担っています。'
    },
    {
        question: '現在の日本の消費税率（標準税率）は何%ですか？',
        choices: ['5%', '8%', '10%', '12%'],
        answer: 2,
        explanation: '正解は「10%」です。2019年10月1日に8%から10%に引き上げられました（食料品などは軽減税率8%）。'
    },
    {
        question: '日本の消費税が初めて導入されたのはいつですか？',
        choices: ['1985年', '1987年', '1989年', '1991年'],
        answer: 2,
        explanation: '正解は「1989年」です。竹下登内閣のもとで税率3%で初めて導入されました。'
    },
    // テクノロジー・時事
    {
        question: 'インターネットの基盤となる通信プロトコルはどれですか？',
        choices: ['HTTP', 'FTP', 'TCP/IP', 'SMTP'],
        answer: 2,
        explanation: '正解は「TCP/IP」です。データを小さなパケットに分割して送受信するプロトコルで、インターネット通信の根幹を支えています。'
    },
    {
        question: 'ChatGPTを開発した企業はどこですか？',
        choices: ['Google', 'Microsoft', 'OpenAI', 'Meta'],
        answer: 2,
        explanation: '正解は「OpenAI」です。2022年11月に公開され、世界中で急速に普及した対話型AIです。'
    },
    {
        question: 'QRコードを開発した日本の企業はどれですか？',
        choices: ['ソニー', 'デンソーウェーブ', 'パナソニック', '富士通'],
        answer: 1,
        explanation: '正解は「デンソーウェーブ」です。1994年にトヨタグループのデンソーウェーブが自動車部品の管理用に開発しました。'
    },
    {
        question: 'Instagramを買収した企業はどこですか？',
        choices: ['Google', 'Amazon', 'Apple', 'Facebook（現Meta）'],
        answer: 3,
        explanation: '正解は「Facebook（現Meta）」です。2012年に約10億ドルで買収しました。当時としては異例の大型買収でした。'
    },
    {
        question: '「GAFA」に含まれない企業はどれですか？',
        choices: ['Google', 'Amazon', 'Microsoft', 'Apple'],
        answer: 2,
        explanation: '正解は「Microsoft」です。GAFAはGoogle・Amazon・Facebook（現Meta）・Appleの頭文字を取った造語です。'
    },
    {
        question: '5Gの「G」は何の略ですか？',
        choices: ['Global', 'Generation', 'Giga', 'Gateway'],
        answer: 1,
        explanation: '正解は「Generation（世代）」です。第5世代移動通信システムの略称で、高速・大容量・低遅延が特徴です。'
    },
    {
        question: '機械学習の英語略称はどれですか？',
        choices: ['AI', 'ML', 'DL', 'NLP'],
        answer: 1,
        explanation: '正解は「ML」です。Machine Learningの略称で、データからパターンを学習してタスクを実行するAIの手法です。'
    },
    {
        question: 'ビットコインのネットワークが稼働し始めた年はいつですか？',
        choices: ['2007年', '2008年', '2009年', '2011年'],
        answer: 2,
        explanation: '正解は「2009年」です。2008年にサトシ・ナカモトと名乗る人物がホワイトペーパーを発表し、2009年にネットワークが稼働しました。'
    },
    {
        question: '世界で最も多く話されている言語（母語話者数）はどれですか？',
        choices: ['英語', 'スペイン語', '中国語（普通話）', 'ヒンディー語'],
        answer: 2,
        explanation: '正解は「中国語（普通話）」です。約9億人以上が母語として話しており、母語話者数では世界最多です。'
    },
    {
        question: '日本でこども家庭庁が発足した年はいつですか？',
        choices: ['2021年', '2022年', '2023年', '2024年'],
        answer: 2,
        explanation: '正解は「2023年」です。2023年4月1日に発足した省庁で、子どもに関する政策を一元的に担当します。'
    }
];

// ===== 定数 =====
const QUIZ_SIZE      = 5;
const HISTORY_DEPTH  = 3;  // 直近何セッション分を除外対象にするか
const LS_KEY         = 'quiz_session_history';

// ===== スコアごとのコメント =====
const scoreComments = [
    '次は満点を目指してみましょう！',
    '少し惜しいですね。もう一度挑戦してみましょう！',
    '半分正解！あともう少しです。',
    'なかなか優秀です！あと一歩で満点です。',
    'すごい！あと1問で満点でした！',
    '完璧です！全問正解おめでとうございます！🎉'
];

// ===== 状態管理 =====
let currentIndex    = 0;
let score           = 0;
let answered        = false;
let sessionQuestions = [];  // 今回のセッションで出題する5問

// ===== DOM 取得 =====
const startScreen      = document.getElementById('start-screen');
const quizScreen       = document.getElementById('quiz-screen');
const resultScreen     = document.getElementById('result-screen');

const startBtn         = document.getElementById('start-btn');
const nextBtn          = document.getElementById('next-btn');
const retryBtn         = document.getElementById('retry-btn');

const questionNumberEl = document.getElementById('question-number');
const progressFill     = document.getElementById('progress-fill');
const questionTextEl   = document.getElementById('question-text');
const choicesEl        = document.getElementById('choices');
const feedbackEl       = document.getElementById('feedback');

const trophyEl         = document.getElementById('trophy');
const starsEl          = document.getElementById('stars');
const scoreTextEl      = document.getElementById('score-text');
const scoreCommentEl   = document.getElementById('score-comment');

// ===== イベント登録 =====
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
retryBtn.addEventListener('click', resetQuiz);

// ===== 出題履歴（localStorage） =====
// 構造: [[id,id,id,id,id], [id,...], [id,...]]  ← 新しい順に最大3セッション分

function loadHistory() {
    try {
        return JSON.parse(localStorage.getItem(LS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveHistory(history) {
    localStorage.setItem(LS_KEY, JSON.stringify(history));
}

// クイズ完了時に今回の問題IDを履歴の先頭に追加し、3件を超えた分は削除する
function recordSession(questions) {
    const history = loadHistory();
    history.unshift(questions.map(q => q._id));
    if (history.length > HISTORY_DEPTH) history.length = HISTORY_DEPTH;
    saveHistory(history);
}

// Fisher-Yates シャッフルで配列をランダム並び替え
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// 直近3セッションに出た問題を除外してランダムに5問選ぶ
// 除外後に5問に満たない場合は古いセッションから順に除外対象を緩和する
function pickQuestions() {
    const history = loadHistory();
    const allIndices = quizData.map((_, i) => i);

    // 除外する深さを3→2→1→0と緩めながら候補を確保する
    for (let depth = history.length; depth >= 0; depth--) {
        const recentIds = new Set(history.slice(0, depth).flat());
        const eligible  = allIndices.filter(i => !recentIds.has(i));
        if (eligible.length >= QUIZ_SIZE) {
            return shuffle(eligible).slice(0, QUIZ_SIZE).map(i => ({ ...quizData[i], _id: i }));
        }
    }
    // フォールバック：全問からランダム選択（理論上ここには来ない）
    return shuffle(allIndices).slice(0, QUIZ_SIZE).map(i => ({ ...quizData[i], _id: i }));
}

// ===== 画面制御 =====

function showScreen(screen) {
    [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
}

// ===== クイズ制御 =====

function startQuiz() {
    currentIndex     = 0;
    score            = 0;
    sessionQuestions = pickQuestions();
    showScreen(quizScreen);
    renderQuestion();
}

function renderQuestion() {
    const q = sessionQuestions[currentIndex];
    answered = false;

    questionNumberEl.textContent = `問題 ${currentIndex + 1} / ${QUIZ_SIZE}`;
    progressFill.style.width = `${((currentIndex + 1) / QUIZ_SIZE) * 100}%`;
    questionTextEl.textContent = `Q${currentIndex + 1}. ${q.question}`;

    choicesEl.innerHTML = '';
    q.choices.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice;
        btn.addEventListener('click', () => selectAnswer(i));
        choicesEl.appendChild(btn);
    });

    feedbackEl.className = 'feedback hidden';
    feedbackEl.textContent = '';
    nextBtn.classList.add('hidden');
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q       = sessionQuestions[currentIndex];
    const buttons = choicesEl.querySelectorAll('.choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === q.answer) {
        score++;
        buttons[selectedIndex].classList.add('correct');
        feedbackEl.className = 'feedback correct-fb';
        feedbackEl.innerHTML = `✅ 正解！ ${q.explanation}`;
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[q.answer].classList.add('correct');
        feedbackEl.className = 'feedback incorrect-fb';
        feedbackEl.innerHTML = `❌ 不正解。 ${q.explanation}`;
    }

    feedbackEl.classList.remove('hidden');
    nextBtn.textContent = currentIndex < QUIZ_SIZE - 1 ? '次の問題へ →' : '結果を見る';
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < QUIZ_SIZE) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    showScreen(resultScreen);
    recordSession(sessionQuestions);

    scoreTextEl.textContent    = `${QUIZ_SIZE}問中 ${score}問 正解`;
    scoreCommentEl.textContent = scoreComments[score];

    if (score === QUIZ_SIZE) {
        trophyEl.classList.remove('hidden');
        starsEl.textContent = '';
    } else {
        trophyEl.classList.add('hidden');
        starsEl.textContent = '★'.repeat(score) + '☆'.repeat(QUIZ_SIZE - score);
    }
}

function resetQuiz() {
    trophyEl.classList.add('hidden');
    starsEl.textContent = '';
    showScreen(startScreen);
}
