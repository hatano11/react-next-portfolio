import type { Work } from "@/types/work";

export const sampleWorks: Work[] = [
  {
    id: "react-pokemon-zukan",
    slug: "react-pokemon-zukan",
    title: "Reactポケモン図鑑",
    description:
      "PokeAPIから取得したポケモンを、日本語の名前・画像・タイプ・特性・種族値とともに閲覧できるWebアプリです。",
    content: [
      "React、TypeScript、Viteを使い、PokeAPIから取得したポケモンを一覧と詳細画面に分けて表示するWebアプリを制作しました。",
      "TanStack Queryでデータ取得・キャッシュ・読み込み状態を管理し、React Routerで一覧から詳細へのページ遷移を実装しました。",
      "詳細画面では日本語名、画像、説明文、タイプ、特性、種族値を表示し、前後のポケモンへの移動にも対応しています。",
      "Tailwind CSSで画面幅に応じたカード配置を設定し、GitHub ActionsとGitHub Pagesを使って公開しました。",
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
    title: "自己紹介サイト",
    description:
      "HTML、CSS、JavaScriptで制作した、学んだことを紹介するWebサイトです。",
    content: [
      "自分のプロフィール、学習中の技術、制作物を複数のページに分けて掲載しました。",
      "スマートフォンでもPCでも読みやすいように、画面幅に応じてレイアウトを調整しています。",
      "GitHub Pagesで公開し、ほかの人がURLから見られるようにしました。",
    ],
    thumbnail: {
      url: "/images/sample-work-02.svg",
      width: 1200,
      height: 675,
    },
  },
];
