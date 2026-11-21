import type { Work } from "@/types/work";

export const sampleWorks: Work[] = [
  {
    id: "react-pokemon-zukan",
    slug: "react-pokemon-zukan",
    title: "Reactポケモン図鑑",
    description:
      "PokeAPIから取得したポケモンを、日本語の名前・画像・タイプ・特性・種族値とともに閲覧できるWebアプリです。",
    content: [
      "【制作目的】PokeAPIを利用し、Reactで外部APIのデータを取得・表示する流れを学ぶために制作しました。",
      "【使用技術】React、TypeScript、Vite、Tailwind CSS、TanStack Query、React Router、GitHub Actions、GitHub Pagesを使用しています。",
      "【主な機能】ポケモンの一覧・詳細表示、日本語名・タイプ・特性・種族値の表示、無限スクロール、前後移動、レスポンシブ表示を実装しました。",
      "【工夫した点】TanStack Queryで取得状態とキャッシュを管理し、読み込み中はスケルトンを表示しました。詳細URLを再読み込みできるよう、公開時はHashRouterを使用しています。",
      "【問題と解決】GitHub ActionsでMac専用パッケージが原因のビルドエラーが発生しました。OS固有パッケージの直接依存を削除し、Linux環境でもnpm ciが成功する構成へ修正しました。",
    ], 
    thumbnail: {
      url: "/images/pokemon-zukan-wide.png",
      width: 2940,
      height: 1672,
    },
    links: [
      {
        label: "公開サイトを見る",
        href: "https://hatano11.github.io/react-pokemon-zukan/",
      },
      {
        label: "GitHubでコードを見る",
        href: "https://github.com/hatano11/react-pokemon-zukan",
      },
    ],
  },
  {
    id: "about-me-site",
    slug: "about-me-site",
    title: "about-me｜自己紹介サイト",
    description:
      "プロフィールや好きなゲーム、音楽、アニメ・漫画を紹介するために制作したポートフォリオサイトです。",
    content: [
      "【制作目的】自分のプロフィールや好きなゲーム、音楽、アニメ・漫画を、複数のページに分けて紹介するために制作しました。",

      "【使用技術】HTML、CSS、JavaScriptを使用しています。GitHubでソースコードを管理し、GitHub Pagesで公開しました。",

      "【ページ構成】TOPではサイト全体の内容と各ページへの導線、PROFILEでは自己紹介と将来の目標、GAMES・MUSIC・ANIME & MANGAでは好きな作品やアーティストを紹介しています。CONTACTには名前・メールアドレス・問い合わせ内容を入力するフォームを配置しました。",

      "【デザイン】黒を基調に、黄色・水色・ピンクのネオンカラーを取り入れ、サイバーパンクの世界観を表現しました。ページごとに背景画像やアクセントカラーを変えながら、サイト全体の統一感も保つようにしました。",

      "【工夫した点】画像と説明文をカード形式で整理し、情報を見つけやすくしました。また、ホバーアニメーションやスムーズスクロールを取り入れ、操作したときの変化が分かるようにしました。",

      "【レスポンシブ対応】画面幅に合わせてレイアウトが変化するように調整し、パソコンだけでなくスマートフォンでも内容を確認しやすくしました。",
    ],
    thumbnail: {
      url: "/images/sample-work-02.svg",
      width: 1200,
      height: 675,
    },
    links: [
      {
        label: "公開サイトを見る",
        href: "https://hatano11.github.io/about-me/",
      },
      {
        label: "GitHubでコードを見る",
        href: "https://github.com/hatano11/about-me",
      },
    ],
  },  
];
