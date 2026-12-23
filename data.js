// ============================================================
// サイトの表示内容はこのファイルだけで変更できます。
// 変更したら GitHub に push すると、十数秒で公開サイトに反映されます。
// （researchmap から自動取得する部分＝氏名・所属・業績・経歴 は
//   ここには書きません。researchmap 側を直せば自動で反映されます）
// ============================================================

const SITE_CONFIG = {
  siteName: "M-Lab クラフト広場",
  featuredRepo: "plamo-babeldoc",
  // トップ画面のピックアップ枠で切り替えられる代表アプリ
  featuredRepos: ["plamo-babeldoc", "Thesis-self-check", "tanemelo", "view-pulse"],
  // researchmap の ID（URL の https://researchmap.jp/○○○ の ○○○ 部分）
  researchmapId: "7000029092",

  // GitHub のユーザー名。公開ツール欄の「まだ載せていないリポジトリ」
  // 自動チェック（管理モード）に使います。
  githubUser: "MLabPages",

  // researchmap から取ったデータを何時間ためておくか（同じ人の再訪時に再取得しない）
  cacheHours: 6,

  // ---- 自由に書き換えられる文言 ----
  text: {
    toolsLead: "やりたいことから棚を選ぶか、「ブラウザですぐ試せる」で気軽に触れるアプリだけに絞り込めます。",
    upcoming: [],
  },

  // ============================================================
  // 目的別の棚（アプリ一覧のグループ分けと早見ナビ）
  // ============================================================
  shelves: [
    {
      id: "research",
      badge: "論文・研究",
      title: "論文を読む・書く・研究を設計する",
      lead: "英語論文の日本語リーディング、提出前のセルフチェック、アンケート尺度の比較、PDF整理まで。",
      summaryItems: ["英語論文翻訳", "卒論チェック", "尺度データベース", "PDF名整理"],
    },
    {
      id: "education",
      badge: "授業・採点",
      title: "授業を運営する・提出物を見る",
      lead: "名簿なしのグループ抽選や、大量の提出物をレイアウトそのまま連続確認・採点する授業支援ツール。",
      summaryItems: ["グループ抽選", "提出物の連続採点", "Classroom連続確認"],
    },
    {
      id: "measurement",
      badge: "反応・視線計測",
      title: "人の反応・視線を測る",
      lead: "カメラ映像を外部へ送らず、視線ヒートマップや表情・姿勢の変化を端末内で手軽に可視化します。",
      summaryItems: ["視線ヒートマップ", "姿勢・表情スコア", "iPhone現場記録"],
    },
    {
      id: "creative",
      badge: "創作・フィールド",
      title: "音をつくる・まちを歩く・遊ぶ",
      lead: "鼻歌からの作曲、光る指板でのギター練習、古地図と現代地図を重ねて見る地域・防災マップ、親子で遊べる車探し。",
      summaryItems: ["鼻歌から作曲", "ギター練習", "古地図×防災マップ", "車探し"],
    },
  ],

  // ============================================================
  // セクションの並び順・表示/非表示
  // ------------------------------------------------------------
  // この配列の「順番」が、そのまま画面の並び順になります。
  //   ・並べ替えたい → 名前の順番を入れ替える
  //   ・隠したい     → その名前を消す（例: "publications" を消すと業績欄が消える）
  // 使える名前:
  //   "interests"（研究の関心・今後の課題） / "news"（お知らせ） /
  //   "tools"（公開ツール） / "publications"（研究業績） /
  //   "career"（経歴） / "contact"（連絡先）
  // ============================================================
  sectionOrder: ["news", "tools", "interests", "publications", "career", "contact"],

  // ---- いま関心のあるテーマ（自由記述）----
  interests: {
    heading: "いま関心のあるテーマ",
    lead: "",
    items: [
      "消費者の身体的な反応から、ブランドや商品の経験を捉えること",
      "直接知覚論・アフォーダンスの考え方を、マーケティングやデザインに活かすこと",
      "カメラやセンサーで、人の経験を負担なく数値として測る仕組みづくり",
      "デザインやプロダクトが、使いやすさを超えて人の行動や気持ちをどう変えるか",
      "新しい商品・サービスが人々に広まっていく過程（イノベーションの普及）",
      "研究で作った測定ツールを、店舗や教育など実際の現場で役立てること",
    ],
  },

  // ---- お知らせ ----
  // 上に書いたものほど先に表示。古いものは消してOK。
  news: [
    {
      date: "2026-12-16",
      text: "車の名前を聞いたり、お題の車を探したりして遊べる「くるまポン！」を掲載しました。",
    },
    {
      date: "2026-12-16",
      text: "光る指板を見ながらロックギターを練習できる「FRETGLOW」を掲載しました。ギターが手元になくても、画面をタップして演奏できます。",
    },
    {
      date: "2026-11-10",
      text: "英語の論文PDFをレイアウトを保ったまま日本語で読めるWindowsアプリ「PLaMo論文リーダー」を公開しました。インストーラーで導入でき、翻訳はPC内のPLaMo 3 Translateで行うため論文を外部に送りません。",
    },
    {
      date: "2026-10-15",
      text: "鼻歌からメロディーと伴奏を育てる音楽スケッチアプリ「たねメロ」を掲載しました。録音・採譜は端末内で処理します。",
    },
    {
      date: "2026-09-29",
      text: "グループ抽選ツールを更新しました。数字のグループ番号、余った人の配分、列の埋め方に対応しています。",
    },
    {
      date: "2026-09-16",
      text: "SeeReact（iPhone）をApp Storeで公開しました。場面と表情・視線の反応を端末内で記録できます。",
    },
    {
      date: "2026-09-05",
      text: "M-Lab クラフト広場として、アプリを探しやすくリニューアルしました。実際の画面の拡大表示と、用途・キーワード検索が使えます。",
    },
    {
      date: "2026-09-02",
      text: "論文PDFファイル名整理を v0.1.1 に更新しました。翻訳版判定の誤検出を修正しています。",
    },
    {
      date: "2026-08-26",
      text: "論文PDFファイル名整理ツールをWindowsアプリとして公開しました。PDF本体はPC内で扱い、確認した候補だけを安全に整理・元に戻せます。",
    },
    {
      date: "2026-08-14",
      text: "提出物連続確認ツールを v1.6.1 に更新しました。JPEG画像のピンチイン・ピンチアウトに対応しています。",
    },
    {
      date: "2026-08-11",
      text: "Classroom提出物レビューア（CRW）を v0.9.9 に更新しました。",
    },
    {
      date: "2026-07-26",
      text: "提出物連続確認ツールが画像・Excel・OpenDocumentなどに対応しました。未対応形式も一覧から消さず、見落としを防ぎます。",
    },
    {
      date: "2026-07-25",
      text: "提出物連続確認ツールをWindowsデスクトップアプリとして公開しました。大判サムネイルで作品を探し、採点・メモまで連続して行えます。",
    },
    {
      date: "2026-07-14",
      text: "Google ClassroomのWord／PowerPoint提出物を、レイアウトを保って連続確認できる教員向けツールを公開しました。",
    },
    {
      date: "2026-07-07",
      text: "AIで開発したツールを公開するサイトを開設しました。",
    },
  ],

  // ============================================================
  // 公開ツール
  // ------------------------------------------------------------
  // ★ 各ツールの shelf（"research" / "education" / "measurement" / "creative"）
  //   ごとに棚へ整理して表示されます。同じ棚の中では上に書いたものが先に並びます。
  //
  //   ・載せたい      → show: true
  //   ・隠したい      → show: false
  //   ・文言を直したい → name / hook / summary / description / tags を書き換える
  //   ・URL を直したい → url を書き換える
  //
  // ★ 新しいリポジトリを作ったとき:
  //   公開サイトの URL のうしろに ?admin=1 を付けて開くと管理パネルが出ます。
  //   「サイトに載せる」ボタン → 「反映する」で、この一覧の末尾に自動追加されます。
  // ============================================================
  tools: [
    // ---- 棚1: 論文・研究 ----
    {
      show: true,
      repo: "plamo-babeldoc",
      shelf: "research",
      name: "MLab論文リーダー",
      featuredTab: "論文翻訳",
      featuredCopy: "英語論文PDFを、図や段組そのままPC内で日本語に訳してスラスラ読む。",
      hook: "英語の論文PDFを、図やレイアウトを崩さず日本語で読みたいときに",
      url: "https://github.com/MLabPages/plamo-babeldoc/releases/latest",
      description:
        "英語の論文PDFを、図や段組を保ったまま日本語に訳して読むWindowsアプリです。PC内で動くPLaMo 3 Translate（Built with PLaMo）とBabelDOCを使い、訳文PDF・対訳PDFに加えて、段落ごとに原文を確認できる読書モードと日本語の読み上げを備えています。必要に応じてDeepLやGeminiなどのクラウド翻訳にも切り替えられます。",
      tags: ["Windows", "研究ツール", "論文", "翻訳", "読み上げ"],
      category: "研究支援",
      audiences: ["research", "education"],
      platform: "Windowsアプリ",
      instantTry: false,
      tryBadges: ["無料インストーラー", "論文の外部送信なし（PLaMo）", "対訳・読み上げ"],
      summary: "訳文・対訳PDFの作成に加え、段落ごとに原文を見比べられる読書モードと読み上げに対応。",
      screenshot: "assets/plamo-reader-craft.png",
      screenshotLabel: "サンプル論文を原文併記で読む読書モード",
      imagePosition: "center top",
      privacyHighlight: "PLaMoなら論文を外部に送らずPC内で翻訳",
      privacyDetail: "PLaMoでの翻訳はPC内で完結します。クラウド翻訳を選んだときだけ本文を各社へ送り、データの扱いを画面に表示します。",
      cta: "Windows版をダウンロード",
      version: "v1.0.11",
      updatedAt: "2026-11-24",
      releaseSync: true,
    },
    {
      show: true,
      repo: "Thesis-self-check",
      shelf: "research",
      name: "卒論セルフチェック",
      featuredTab: "卒論点検",
      featuredCopy: "提出前のWord論文をブラウザ内で点検。見落としをひとつずつ整えられます。",
      hook: "卒論・レポートの提出前に、形式ミスや引用の見落としを点検したいときに",
      url: "https://thesis-self-check.vercel.app",
      description:
        "卒業論文の文字数・見出し・引用などを提出前に確認できるセルフチェックサイトです。ファイルを送らず、ブラウザ内で形式面の見落としを確かめ、提出前に自分で整えられます。",
      tags: ["Webアプリ", "卒論支援"],
      category: "学習サポート",
      audiences: ["education", "research"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "ファイル外部送信なし"],
      summary: "Wordファイルを選ぶだけで、文字数・見出し・図表番号・引用の気になる箇所を一覧チェック。",
      privacyHighlight: "ファイルを送らず、その場でチェック",
      privacyDetail: "論文ファイルはブラウザ内で処理され、外部へ送信されません。",
      screenshot: "assets/thesis-check-screen.png",
      screenshotLabel: "サンプル論文のチェック結果",
      imagePosition: "center top",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "management-scale-atlas",
      shelf: "research",
      name: "経営学・マーケティング概念・尺度アトラス",
      hook: "アンケート調査で「どの概念をどの尺度で測るか」を探して比べたいときに",
      url: "https://mlabpages.github.io/management-scale-atlas/",
      description:
        "経営学・マーケティングの概念と測定尺度を、日本語で検索・比較して研究設計につなげるデータベースです。関連する概念や尺度を見比べながら探せます。",
      tags: ["Webアプリ", "尺度", "研究支援"],
      category: "研究支援",
      audiences: ["research"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "先行研究の使用例つき"],
      summary: "測りたい概念を選ぶと、登録済みの測定尺度・項目数・先行研究での使用実績を並べて比較できます。",
      privacyHighlight: "概念探しから尺度比較まで一か所で",
      privacyDetail: "検索や比較はブラウザで行え、研究設計のメモは利用中のブラウザ内に保存されます。",
      screenshot: "assets/scale-atlas-craft.png",
      screenshotLabel: "概念を選んで測定尺度を比較する画面",
      imagePosition: "center top",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "paper-pdf-renamer",
      shelf: "research",
      name: "論文PDFファイル名整理",
      hook: "意味不明なファイル名の論文PDFを「著者・年・タイトル」に一括整理したいときに",
      url: "https://github.com/MLabPages/paper-pdf-renamer/releases/latest",
      description:
        "保存した論文PDFを、書誌情報を確認しながら分かりやすいファイル名へ整理するWindowsアプリです。候補を確認してから実行でき、直近の変更は元に戻せます。",
      tags: ["Windowsアプリ", "論文整理", "研究支援"],
      category: "研究支援",
      audiences: ["research"],
      platform: "Windowsアプリ",
      instantTry: false,
      tryBadges: ["PDF本体は送信なし", "変更前後の確認・元に戻せる"],
      summary: "フォルダ内のPDFからDOI・書誌情報を照合し、候補を確認してから安全にリネームできます。",
      screenshot: "assets/pdf-renamer-craft.png",
      screenshotLabel: "サンプルPDFの変更前・変更後を確認",
      privacyHighlight: "PDF本体はPC内で扱い、確認してから整理",
      privacyDetail: "PDF本体は外部へ送信しません。書誌情報の照合時だけ、DOIやタイトルなどの文字列を外部サービスへ送ります。",
      cta: "Windows版をダウンロード",
      version: "v0.1.1",
      updatedAt: "2026-09-02",
      releaseSync: true,
    },

    // ---- 棚2: 授業・採点 ----
    {
      show: true,
      repo: "class-picker",
      shelf: "education",
      name: "グループ抽選ツール",
      hook: "授業やワークショップで、事前名簿なし・その場ですぐ班分けしたいときに",
      url: "https://mlabpages.github.io/class-picker/",
      description:
        "授業や研修でグループ分けをするための抽選サイトです。参加コードでクラスを分け、男女均等のほか、数字のグループ番号、余った人の配分、列の埋め方、1列あたりの組数の上限も選べます。空いている組のうち人数の少ないところから順に割り当て、名簿の準備なしですぐ使えます。",
      tags: ["Webアプリ", "授業支援"],
      category: "授業支援",
      audiences: ["education"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["名簿・登録不要", "QR・参加コードですぐ集合"],
      summary: "参加コードやQRを共有するだけ。男女均等や余り人数の配分、座席列の並びまで柔軟に調整できます。",
      screenshot: "assets/class-picker-screen.png",
      screenshotLabel: "参加コードを使った抽選の準備画面",
      privacyHighlight: "名簿の準備なしですぐ使えます",
      privacyDetail: "氏名や名簿データは収集しません。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "student-submission-viewer",
      shelf: "education",
      name: "提出物連続確認ツール",
      hook: "PCに集めたWord・パワポ・PDF・画像の提出物を、次々めくって採点したいときに",
      url: "https://github.com/MLabPages/student-submission-viewer/releases/latest",
      description:
        "Office／PDF／画像の提出物をまとめて読み込み、大判サムネイルで探しながら連続確認・採点できるWindowsアプリです。未対応形式も消さずに一覧で知らせます。",
      tags: ["Windowsアプリ", "画像対応", "見落とし防止"],
      category: "授業支援",
      audiences: ["education"],
      platform: "Windowsアプリ",
      instantTry: false,
      tryBadges: ["提出物の外部送信なし", "採点メモCSV出力"],
      summary: "フォルダごと読み込んでショートカットで連続閲覧。大判サムネイル一覧と点数・メモ記録を一画面で。",
      screenshot: "assets/submission-viewer-craft.png",
      screenshotLabel: "サンプル作品の表示と確認メモ",
      privacyHighlight: "提出物を送らず、PC上で連続確認",
      privacyDetail: "提出物は外部へ送信せず、利用者のWindows PC上で処理します。",
      cta: "Windows版をダウンロード",
      version: "v1.6.1",
      updatedAt: "2026-08-14",
      releaseSync: true,
    },
    {
      show: true,
      repo: "classroom-office-reviewer",
      shelf: "education",
      name: "Classroom提出物レビューア（CRW）",
      hook: "Google Classroom上の提出物を、レイアウト崩れなく連続確認・投影したいときに",
      url: "https://github.com/MLabPages/classroom-office-reviewer",
      description:
        "Google Classroomの提出物を、できるだけ元のレイアウトを保ったPDFとして連続確認・全画面発表できるWindows向けChrome拡張です。Word／PowerPoint／Google形式に対応します。",
      tags: ["Windows", "授業支援", "Classroom"],
      category: "研究・教育支援",
      audiences: ["education"],
      platform: "Windows・Chrome拡張",
      instantTry: false,
      tryBadges: ["Classroom連携", "全画面の講評・発表にも"],
      summary: "WordやPowerPointの提出物を元の見た目に近いPDFで次々と表示。授業中の全体講評にも便利です。",
      screenshot: "assets/classroom-reviewer-craft.png",
      screenshotLabel: "サンプル提出物の連続確認画面",
      privacyHighlight: "PC上で提出物をスムーズに確認",
      privacyDetail: "提出物は利用者のPC上で扱います。",
      cta: "導入方法を見る",
      version: "v0.9.9",
      updatedAt: "2026-08-11",
      releaseSync: true,
    },
    {
      show: true,
      repo: "classbgm",
      shelf: "education",
      name: "ClassBGM",
      hook: "授業のシーンに合わせて、ブラウザだけでBGMとタイマーを回したいときに",
      url: "https://classbgm.mlabcraft.com/",
      description:
        "授業中のシーンに合わせて使えるBGMプレイヤー＆カウントダウンタイマーです。自習・グループワーク・読書・テスト・休憩などのプリセットとオリジナルメロディ、お話モード、終了チャイム、黒板・画面表示モードを備え、音声はWeb Audio APIでブラウザ内生成するため外部音源ファイルは不要です。",
      tags: ["Webアプリ", "授業支援", "BGM", "タイマー"],
      category: "授業支援",
      audiences: ["education"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "外部音源ファイル不要"],
      summary: "シーン別プリセットとオリジナル曲、お話モード、授業タイマー＆終了チャイムをブラウザだけで。",
      screenshot: "assets/classbgm-craft.png",
      screenshotLabel: "授業シーン別プリセットとタイマーの操作画面",
      imagePosition: "center top",
      privacyHighlight: "音声はブラウザ内で生成、外部音源ファイルなし",
      privacyDetail: "メロディや環境音はWeb Audio APIで端末内生成します。外部の音源ファイルを読み込んだり送信したりしません。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "class-attendance-check",
      shelf: "education",
      name: "出席コード確認",
      hook: "学生証タッチ直後の退出（ピ逃げ）を防ぎ、授業中の在室を確かめたいときに",
      url: "https://class-attendance-check-mlab.web.app/",
      description:
        "授業中に30秒ごとに切り替わる6桁コードをプロジェクターへ表示し、学生のスマホ入力と大学システムの学生証タッチ履歴（CSV / Excel）を照合して出席を判定するWebアプリです。同一端末からの代理入力疑いのフラグ付けや、照合結果のCSV出力にも対応します。",
      tags: ["Webアプリ", "授業支援", "出席確認"],
      category: "授業支援",
      audiences: ["education"],
      platform: "Webアプリ",
      instantTry: false,
      tryBadges: ["教員はGoogleログイン", "学生入力はログイン不要"],
      summary: "30秒ワンタイムコードと学生証タッチCSVを照合し、出席・ピ逃げ疑い・タッチ忘れを一覧判定。",
      screenshot: "assets/class-attendance-check-craft.png",
      screenshotLabel: "ライブ出席コードと提出状況の管理画面",
      imagePosition: "center top",
      privacyHighlight: "教員アカウントごとにセッションを分離",
      privacyDetail: "教員はGoogleアカウントでログインし、授業セッションと提出履歴はアカウントごとに分離されます。学生のコード入力画面はログイン不要です。照合用の学生証タッチ履歴ファイルはブラウザ上で読み込みます。",
      hideReadme: true,
      cta: "ブラウザで開く",
    },
    {
      show: true,
      repo: "design-thinking-studio",
      shelf: "education",
      name: "Design Thinking Studio",
      hook: "授業やワークショップで、デザイン思考の5ステップを付箋とAI壁打ちで進めたいときに",
      url: "https://dt.mlabcraft.com/",
      description:
        "共感・問題定義・創造・プロトタイプ・テストの5ステップを、付箋・テンプレート・AI壁打ちで進めるデザイン思考Webアプリです。6桁のルームコードや共有URLでチーム・授業の共同編集ができ、ログインすると非公開ボードのクラウド同期も使えます。Markdownのダウンロードや印刷・PDF保存にも対応します。",
      tags: ["Webアプリ", "授業支援", "デザイン思考"],
      category: "授業支援",
      audiences: ["education"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要ですぐ試せる", "ルームコードで共同編集"],
      summary: "5ステップの付箋ボードとテンプレート、AI壁打ち、ルームコード共有での共同編集をブラウザだけで。",
      screenshot: "assets/design-thinking-studio-craft.png",
      screenshotLabel: "プロジェクト作成とルーム参加のトップ画面",
      imagePosition: "center top",
      privacyHighlight: "未ログインでも共有ボードを利用可能",
      privacyDetail: "ログインすると非公開ボードをスマホ・PC間で同期します。未ログインでもルームコードの共有ボードは使えます。アプリ内のGemini AI壁打ちを使う場合は、入力内容をGemini APIへ送ります。",
      hideReadme: true,
      cta: "ブラウザで試してみる",
    },

    // ---- 棚3: 反応・視線計測 ----
    {
      show: true,
      repo: "view-pulse",
      shelf: "measurement",
      name: "View Pulse",
      featuredTab: "視線ヒートマップ",
      featuredCopy: "画像や動画を見ているときの視線ヒートマップと表情変化を、ブラウザ内だけで手軽に分析。",
      hook: "画像や動画の「どこを見て、どこで心が動いたか」を手軽に確かめたいときに",
      url: "https://mlabpages.github.io/view-pulse/",
      description:
        "画像・動画・YouTubeを表示し、内カメで表情とおおまかな視線を端末内で分析するWebアプリです。表示内容と反応の変化を確かめ、研究や試作に活用できます。",
      tags: ["Webアプリ", "内カメ", "計測", "研究"],
      category: "計測・可視化",
      audiences: ["measurement"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "端末内だけでカメラ分析"],
      summary: "画像・動画・YouTubeを再生しながらWebカメラで反応を推定し、視線ヒートマップで振り返れます。",
      screenshot: "assets/view-pulse-heatmap-craft.png",
      screenshotLabel: "記録後の視線ヒートマップと反応分析",
      imagePosition: "center 82%",
      privacyHighlight: "表示コンテンツと内カメ反応を端末内で同期",
      privacyDetail: "表情や視線の推定は端末内で行います。顔動画の保存は利用者が選択できます。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "reaction-meter",
      shelf: "measurement",
      name: "リアクションメーター",
      hook: "発表や体験中の「笑顔・前のめり度・動き」をリアルタイム数値で記録したいときに",
      url: "https://mlabpages.github.io/reaction-meter/",
      description:
        "カメラで身体反応を計測・記録するWebアプリです。映像は保存・送信せず、身体の動きや前傾などの数値データを確認・記録できます。授業や実験で反応の変化を振り返れます。",
      tags: ["Webアプリ", "計測"],
      category: "計測・可視化",
      audiences: ["measurement"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "映像は保存・送信なし"],
      summary: "カメラ映像を残さず、表情・姿勢・注視などのスコア推移だけをブラウザ上でリアルタイム計測。",
      screenshot: "assets/reaction-meter-craft.png",
      screenshotLabel: "カメラ開始前の計測画面",
      privacyHighlight: "映像を残さず反応を可視化",
      privacyDetail: "カメラ映像は保存・送信せず、数値データのみを扱います。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "view-pulse-ios",
      shelf: "measurement",
      name: "SeeReact",
      hook: "展示や店舗などの現場で、「見ていた景色」と「表情・視線」をiPhoneで同時記録したいときに",
      url: "https://apps.apple.com/jp/app/seereact/id6795166917",
      description:
        "外カメラで見ていた場面と、内カメラの表情・視線を、iPhone内で同時に記録するアプリです。視線ヒートマップや反応のタイムライン、表情付き動画で振り返り、分析データも書き出せます。医療・診断目的ではありません。",
      tags: ["iPhoneアプリ", "計測", "App Store"],
      category: "計測・可視化",
      audiences: ["measurement"],
      platform: "iPhoneアプリ",
      instantTry: false,
      tryBadges: ["App Store公開中", "撮影データはiPhone内で完結"],
      summary: "外カメの風景と内カメの反応を同時収録。アバター再生やヒートマップ、分析データ書き出しに対応。",
      screenshot: "assets/seereact-replay-craft.png",
      screenshotLabel: "表情アバターの反応を再生する実アプリ画面",
      imageFit: "portrait",
      imageBackdrop: "#0b0f14",
      imagePosition: "center 44%",
      privacyHighlight: "撮影データは端末内、共有は選んだときだけ",
      privacyDetail: "表情・視線の推定はiPhone内で行います。デベロッパはアプリからデータを収集しません。",
      cta: "App Storeで見る",
    },

    // ---- 棚4: 創作・フィールド ----
    {
      show: true,
      repo: "tanemelo",
      shelf: "creative",
      name: "たねメロ",
      featuredTab: "鼻歌で作曲",
      featuredCopy: "思いついた鼻歌をその場でメロディー譜に。コード伴奏を付けて気軽に音楽スケッチ。",
      hook: "ふと思いついた鼻歌や口笛から、メロディー譜と伴奏つきの曲を育てたいときに",
      url: "https://tanemelo.mlabcraft.com/",
      description:
        "鼻歌や口笛からメロディーを採譜し、五線譜やピアノロールで編集できる音楽スケッチアプリです。自分のメロディーにコードや簡易伴奏を付けて聞き返し、MIDIやWAVなどで書き出せます。録音音声と採譜処理は端末内で扱います。",
      tags: ["Webアプリ", "音楽", "作曲", "鼻歌"],
      category: "音楽・創作",
      audiences: ["education", "creative"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "録音・採譜は端末内で完結"],
      summary: "マイクで鼻歌を録音すると五線譜・ピアノロールに変換。コード提案や伴奏再生、MIDI/WAV書き出しまで。",
      screenshot: "assets/tanemelo-craft.png",
      screenshotLabel: "サンプルメロディーのピアノロールと伴奏設定",
      imagePosition: "center 65%",
      privacyHighlight: "録音・採譜は端末内で完結",
      privacyDetail: "録音音声は利用中のブラウザ内に保存し、外部の解析APIへ送信せず端末内で採譜します。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "fretglow",
      shelf: "creative",
      name: "FRETGLOW",
      hook: "タブ譜が読めなくても、ギターで最初のリフを弾いてみたいときに",
      url: "https://fretglow.mlabcraft.com/",
      description: "光る指板と指ごとの色を頼りに、弦1本のリフからコードまで練習できます。伴奏に合わせて自由に弾けるジャムスタジオとチューナーも使えます。",
      tags: ["Webアプリ", "音楽", "ギター", "ロック", "練習"],
      category: "音楽・創作",
      audiences: ["education", "creative"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "楽器なしでも演奏可能"],
      summary: "光る指板で押さえる位置と指づかいを確認しながら、リフやコードを練習。画面のタップでも、手元のギターでも演奏できます。",
      screenshot: "assets/fretglow-craft.png",
      screenshotLabel: "6弦1本でリフを練習する画面と、指づかいを色で示す指板",
      imagePosition: "center center",
      privacyHighlight: "クラウド同期は任意",
      privacyDetail: "練習の進み具合はブラウザに保存されます。クラウド同期を利用すると、進捗データをサーバーに送信します。",
      cta: "ブラウザで試してみる",
    },
    {
      show: true,
      repo: "ar-regional-history-hazard",
      shelf: "creative",
      stage: "prototype",
      name: "古地図でたどる地域の歴史・防災",
      hook: "古地図や昔の航空写真と今の地図を重ねて、まちの変遷や防災を調べたいときに",
      url: "https://mlabpages.github.io/ar-regional-history-hazard/",
      description:
        "古地図・年代別航空写真と現在の地図を重ね、地域の歴史やまちの変遷、防災情報を比べて探るスマートフォン向けWebアプリです。スワイプ比較もできます。",
      tags: ["Webアプリ", "古地図", "防災"],
      category: "地域・防災学習",
      audiences: ["education", "research", "creative"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["カメラなしで体験可", "ブラウザですぐ開ける"],
      summary: "年代別の古地図・航空写真と現在地図をスワイプ比較。カメラなしでも歴史・防災スポットを探索できます。",
      screenshot: "assets/ar-regional-history-hazard-screen.png",
      screenshotLabel: "カメラなしで歴史スポットを探す画面",
      imageFit: "portrait",
      imageBackdrop: "#0d182e",
      imagePosition: "center 38%",
      privacyHighlight: "地図で地域の過去と現在を比較",
      privacyDetail: "カメラ・位置情報は、調整中の現地AR表示を使う場合だけ利用します。",
      cta: "試作版をブラウザで試す",
    },

    {
      show: true,
      repo: "kuruma-pon",
      hideReadme: true,
      shelf: "creative",
      name: "くるまポン！",
      hook: "乗り物が好きなお子さんと、車の名前や音で遊びたいときに",
      url: "https://kuruma-pon.mlabcraft.com/",
      description: "画面をタップすると車が登場します。好きな車を選んで走らせたり、お題の車を見つけてタップする「さがしてポン」で遊んだりできます。空の色は昼・夕方・夜に切り替えられます。",
      tags: ["Webアプリ", "親子", "乗り物", "ゲーム"],
      category: "親子・遊び",
      audiences: ["creative"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "音声・効果音はオフにできます"],
      summary: "タップして車を走らせ、名前や音を聞いてみよう。走ってくる車の中から、お題と同じ車を探すゲームも楽しめます。",
      screenshot: "assets/kuruma-pon-craft.png",
      screenshotLabel: "道路を走る車の中からタンクローリーを探す「さがしてポン」",
      imagePosition: "center center",
      privacyDetail: "アカウント登録や名前の入力は不要です。画面上の「おと」と「こえ」で効果音と読み上げを個別に切り替えられます。",
      cta: "ブラウザで遊んでみる",
    },
    {
      show: true,
      repo: "mlab-form-museum",
      hideReadme: true,
      shelf: "creative",
      name: "FORM / M-Lab 美術館",
      hook: "ブラウザで3D美術館を歩き、リップや彫刻に触れて遊びたいときに",
      url: "https://museum.mlabcraft.com/",
      description:
        "Three.jsで作った、ブラウザで遊べる3D美術館です。リップ展（ふた開閉・回転・塗り替え）、音が鳴る彫刻展（演奏や「まねっこ演奏」）、オリジナルのリップを作って飾れる工房、八方対称で描ける壁キャンバスに加え、星のかけら探し・影あてクイズ・かくれんぼ・来館手帳・記念写真など、登録不要ですぐ遊べます。学生展の応募・審査（教員の承認後に公開）や展示前の確認室も備えます。",
      tags: ["Webアプリ", "3D", "美術館", "創作"],
      category: "創作・遊び",
      audiences: ["creative", "education"],
      platform: "Webアプリ",
      instantTry: true,
      tryBadges: ["登録不要・すぐ試せる", "記録はブラウザ内のみ"],
      summary: "3D美術館でリップ展・音の彫刻・工房・壁キャンバスを体験。探しものやクイズ、学生展の応募にも対応。",
      screenshot: "assets/mlab-form-museum-craft.png",
      screenshotLabel: "かたちの標本室と入口ホールの3D展示画面",
      imagePosition: "center center",
      privacyHighlight: "記録はブラウザのlocalStorageのみ",
      privacyDetail: "来館記録や工房作品・壁の絵はブラウザのlocalStorageにのみ保存され、学生展へ応募しない限り外部に送信されません。",
      cta: "ブラウザで遊んでみる",
    },

    // ↓ 以下は今は非表示（show: false）。載せたくなったら true にしてください。
    {
      show: false,
      repo: "virtual-ride",
      name: "バーチャルライド",
      url: "https://mlabpages.github.io/virtual-ride/",
      description:
        "ルームバイクを漕ぐと、街並みの映像が速度に連動して流れるWebアプリです。室内トレーニングを観光気分で楽しめます。",
      tags: ["Webアプリ", "運動"],
    },
    {
      show: false,
      repo: "face-glowup",
      name: "今日は、ひとつだけ。",
      url: "https://mlabpages.github.io/face-glowup/",
      description: "顔をカメラで写すと垢抜けのヒントを提示するWebアプリ(解析はブラウザ内のみ・写真は送信しない)",
      tags: ["Webアプリ", "美容"],
    },
    {
      show: false,
      repo: "BodyResponseResearchTool",
      name: "身体反応リサーチツール",
      url: "https://github.com/MLabPages/BodyResponseResearchTool",
      description:
        "カメラ映像から消費者調査向けの身体反応指標を、端末内で推定する研究用プロトタイプです（利用にはローカル環境での起動が必要）。",
      tags: ["研究ツール", "計測"],
    },
    // ↓ お試し・実験用のリポジトリ。研究者サイトに載せるものではない想定です（非表示のまま推奨）。
    {
      show: false,
      repo: "my-fruit-picker",
      name: "my-fruit-picker",
      url: "https://mlabpages.github.io/my-fruit-picker/",
      description: "（お試し用。表示する場合は説明文を書いてください）",
      tags: [],
    },
    {
      show: false,
      repo: "group_test",
      name: "group_test",
      url: "https://mlabpages.github.io/group_test/",
      description: "（お試し用。表示する場合は説明文を書いてください）",
      tags: [],
    },
  ],

  // ---- 役立つ知識記事 ----
  articles: [
    {
      repo: "design-antenna",
      name: "デザインアンテナ",
      tag: "デザイン",
      url: "https://design-antenna.mlabcraft.com/",
      thumbnail: "assets/design-antenna-article.webp",
      description: "スライドやウェブサイトづくりに使えるデザインの知識を、具体例と出典つきで一日ひとつ。",
    },
    {
      repo: "affordance-zukan",
      name: "アフォーダンス図鑑",
      tag: "観察・知覚",
      url: "https://affordance-zukan.mlabcraft.com/",
      thumbnail: "assets/affordance-zukan-article.webp",
      description: "身近な道具や空間がどんな行動を促すのか、日常の実例を図とともに一日ひとつ。",
    },
    {
      repo: "ohiru-howa",
      name: "お昼のひとこと法話集",
      tag: "こころ・視点",
      url: "https://ohiru-howa.mlabcraft.com/",
      thumbnail: "assets/ohiru-howa-article.webp",
      description: "日々の出来事を仏教の視点から見つめる、短い法話を一日ひとつ。",
    },
  ],

  // ---- 連絡先 ----
  // Google フォームを作って共有URLをここに貼ると「メッセージを送る」ボタンが出ます。
  // 空欄なら案内文だけ表示されます。
  contact: {
    googleFormUrl: "https://forms.gle/FvAwRbu2spdFFnmR8",
    note: "研究・ツールに関するお問い合わせやご意見をお寄せください。",
  },
};
