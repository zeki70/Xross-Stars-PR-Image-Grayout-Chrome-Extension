# Xross Stars PR Image Grayout (Chrome Extension)

`xross-stars.com` のページ上で、`/_next/image?url=...` 形式の画像URLを解析し、
デコード後の `url` パラメータ内に `pr`（大文字小文字は無視）を含む画像をグレーアウトします。

## 仕組み

- `img` 要素の `src` / `currentSrc` / `srcset` を確認
- `https://xross-stars.com/_next/image?url=...` のときだけ `url` パラメータを抽出
- 抽出文字列に `pr` を含む場合に CSS クラスを付与
- 動的に読み込まれる画像にも `MutationObserver` で追従

## 使い方

1. Chrome で `chrome://extensions` を開く
2. 右上の「デベロッパーモード」を ON
3. 「パッケージ化されていない拡張機能を読み込む」を押す
4. このフォルダ（`manifest.json` があるフォルダ）を選択
5. `https://xross-stars.com/` を開いて動作確認

## イメージ画像
<img width="1264" height="968" alt="image" src="https://github.com/user-attachments/assets/3a7455a6-a8da-4d41-812f-0efbdfbc2d34" />


## カスタマイズ

- グレーの強さは `content.js` の `filter: grayscale(100%)` を調整
- 透過率は `opacity: 0.45` を調整
