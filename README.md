# 光のパルス / PULSE GRID

30秒間、光ったパネルを選ぶ反応ゲーム。正解で10点、ミスで3点減点（最低0点）。平均反応時間・正解率・自己ベストを確認できます。

## 遊び方
クリック・タップ、または矢印キーでパネル間を移動してEnter / Spaceで選択します。

30秒を完走した場合のみ最高記録を更新します。途中終了・画面が非表示になった場合は中断扱いとなります。

## ローカルで遊ぶ
`index.html` をブラウザーで開きます。ビルド・サーバー・追加ライブラリは不要です。

## GitHub Pages
Settings → Pages → Build and deployment → Source を Deploy from a branch に設定し、ブランチ `main`、フォルダー `/(root)` を選択して保存してください。公開先は通常 https://sagak-dev.github.io/01-7/ です。Pagesはこのコミットでは設定・公開していません。

外部素材・通信・広告・音楽はありません。自己ベストはブラウザーの localStorage に保存します。

## 回帰テスト（開発者向け）
Node.js を使用します。ルートディレクトリで次のコマンドを実行してください。

```sh
npm install --no-save --no-package-lock playwright
npx playwright install webkit
node tests/browser-regression.cjs
```

ローカルの一時HTTPサーバーを起動し、320px、375px、横向き、PC画面で実ブラウザーの操作とレイアウトを検証します。ゲーム本体にライブラリは不要です。
