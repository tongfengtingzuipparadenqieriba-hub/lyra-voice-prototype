// ============================================================
// 清澄ライラのふしぎなボイス - ボイスデータ定義ファイル
// 日々のボイス追加・時間調整・配信追加はこのファイルのみ編集してください
// ============================================================

window.VOICE_CONFIG = {
  // 初期状態で読み込むメイン動画ID
  defaultVideoId: "zSmwIonV55U",

  // 出典アーカイブ一覧（複数配信から追加する場合はここに追記）
  archives: {
    zSmwIonV55U: {
      title: "【ライラの枠】収益化記念！歌枠リレー！【 #UNIT_B / #清澄ライラ】",
      url: "https://www.youtube.com/live/zSmwIonV55U"
    },
    irE4c5EUNoI: {
      title: "【MiSide】物語＆ギミックに魅了されちゃうドキドキ大傑作ホラーゲーム【 #UNIT_B / #清澄ライラ】",
      url: "https://www.youtube.com/live/irE4c5EUNoI"
    }
  },

  // ボイス一覧
  // ※ videoId を省略した場合は defaultVideoId が自動的に使われます
  // ※ start / end は "15:29.0" のようなタイムスタンプでも 158.0 のような秒数でも指定可能です
  voices: [
    {
      id: "moshi-moshi",
      label: "もしもし聞こえますか？",
      category: "あいさつ・MC",
      start: 158.0,
      end: 164.5,
      whisper: true
    },
    {
      id: "koe-gatagata",
      label: "声がガタガタです…",
      category: "あいさつ・MC",
      start: 579.0,
      end: 584.2,
      whisper: true
    },
    {
      id: "raira-tan",
      label: "「ライラたん」て呼んでいいですよ",
      category: "あいさつ・MC",
      start: "15:29.0",
      end: "15:33.4",
      whisper: true
    },
    {
      id: "osenbei",
      label: "おせんべい喋りました",
      category: "おしゃべり",
      start: "16:27.5",
      end: "16:34.1",
      whisper: true
    },
    {
      id: "plank-3min",
      label: "プランク3分てキツくて…",
      category: "おしゃべり",
      start: "27:21.5",
      end: "27:28.6",
      whisper: true
    },
    {
      id: "ika-senbei",
      label: "イカせんべいの音です",
      category: "音あそび",
      start: 2436.0,
      end: 2444.0,
      whisper: true
    },
    {
      id: "ramune-can",
      label: "たまごっちラムネのカンカンの音",
      category: "音あそび",
      start: 2455.0,
      end: 2466.0,
      whisper: true
    },
    {
      id: "bye-bye",
      label: "ありがとうございました！バイバイ",
      category: "エンディング",
      start: 2871.1,
      end: "47:59.0",
      whisper: true
    },
    // 【MiSide】枠（irE4c5EUNoI）追加ボイス
    {
      id: "miside-greeting-lyra",
      videoId: "irE4c5EUNoI",
      label: "みなさ～ん、こんばんは〜、えへへ",
      category: "あいさつ・MC",
      start: "01:12.0",
      end: "01:22.7"
    },
    {
      id: "miside-move-aa",
      videoId: "irE4c5EUNoI",
      label: "移動します⋯あーっ！！",
      category: "あいさつ・MC",
      start: "12:13.0",
      end: "12:30.0",
      loud: true
    },
    {
      id: "miside-blind-walk-ita",
      videoId: "irE4c5EUNoI",
      label: "ごめんなさい、音はちゃんと聞いてるからっ",
      category: "実況",
      start: "49:24.0",
      end: "49:34.0"
    },
    {
      id: "miside-no-hand-aa",
      videoId: "irE4c5EUNoI",
      label: "あれ？行けない。手が出てこない⋯あーっ！",
      category: "実況",
      start: "56:42.0",
      end: "56:49.0",
      loud: true
    },
    {
      id: "miside-suggoijan",
      videoId: "irE4c5EUNoI",
      label: "えっ！？⋯ｽｯｺﾞｲｼﾞｬﾝ!!",
      category: "実況",
      start: "1:03:37.0",
      end: "1:03:47.0"
    },
    {
      id: "miside-cooking-game-world",
      videoId: "irE4c5EUNoI",
      label: "ゲームの世界ならお料理もうまくできるかもしれない！",
      category: "実況",
      start: "1:06:32.0",
      end: "1:06:40.0"
    },
    {
      id: "miside-renda-dakedo",
      videoId: "irE4c5EUNoI",
      label: "えへへへー、連打してるだけだけどぉ",
      category: "実況",
      start: "1:17:15.0",
      end: "1:17:26.0"
    },
    {
      id: "miside-sneeze-mute",
      videoId: "irE4c5EUNoI",
      label: "ﾍｸｼｯ⋯ミュート忘れた、失礼しました",
      category: "おしゃべり",
      start: "1:20:00.0",
      end: "1:20:06.5"
    },
    {
      id: "miside-wait-scary-help",
      videoId: "irE4c5EUNoI",
      label: "ねえ待って怖い！助けて！誰か助けて！",
      category: "実況",
      start: "1:28:09.0",
      end: "1:28:18.0"
    },
    {
      id: "miside-muri-matte-muri",
      videoId: "irE4c5EUNoI",
      label: "あ゙あ゙あ゙あ゙あ゙！！ムリ待ってムリ！！",
      category: "実況",
      start: "1:29:17.0",
      end: "1:29:26.0",
      loud: true
    },
    {
      id: "miside-muri-kamo-doushiyou",
      videoId: "irE4c5EUNoI",
      label: "ねぇ゙ぇ゙ぇ゙待ってムリかもどうしよう！",
      category: "実況",
      start: "1:29:49.0",
      end: "1:29:53.0",
      loud: true
    },
    {
      id: "miside-tsurushiteru-aa",
      videoId: "irE4c5EUNoI",
      label: "ねえ吊るしてるよっ、あ゙あ゙あ゙あ゙あ゙っ！",
      category: "実況",
      start: "1:31:08.0",
      end: "1:31:18.0",
      loud: true
    },
    {
      id: "miside-koichiwa-eee",
      videoId: "irE4c5EUNoI",
      label: "あ、人だ！ｺｲﾁﾜ！⋯え゙ぇ゙ぇ゙ぇ゙ぇ゙っ！",
      category: "実況",
      start: "2:01:56.0",
      end: "2:02:05.0",
      loud: true
    }
  ]
};
