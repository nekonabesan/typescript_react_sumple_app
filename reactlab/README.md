# reactlab トラブルシューティング

## エラーの原因

今回のログから、主な原因は以下です。

1. `react-scripts: not found`
`npm start` 実行時点で `node_modules` が未インストールだったためです。
その後 `npm install` に成功しているため、このエラー自体は依存関係の未導入が直接原因です。

2. `npm run dev` が失敗
このプロジェクトは Create React App (CRA) 構成で、`dev` スクリプトは定義されていません。
`package.json` の scripts は `start` / `build` / `test` / `eject` です。

3. 非推奨警告が大量に出る
`react-scripts@5` を中心とした CRA 系の依存ツリーに、保守終了または非推奨のパッケージが多く含まれるためです。
CRA 自体が現在は新規採用の第一候補ではなく、依存の古さが警告として表面化しています。

## 対応策

### まず動かすための具体的な打ち手

1. 依存関係を導入
2. CRA の正しい起動コマンドで実行

```bash
cd reactlab
npm install
npm start
```

`npm run dev` は CRA では使用しません。

### 中長期の打ち手

セキュリティ警告や非推奨依存を減らしたい場合は、CRA から Vite へ移行するのが現実的です。

## package.json を修正する場合の追加・削除パッケージ（Vite 移行案）

### 削除候補

```txt
react-scripts
```

### 追加候補

```txt
vite
@vitejs/plugin-react
```

### scripts 変更例

```json
{
	"scripts": {
		"dev": "vite",
		"build": "vite build",
		"preview": "vite preview",
		"test": "react-scripts test"
	}
}
```

注: テスト基盤まで移行する場合は `test` も Vitest などへ切り替えます。段階移行中は上記のように一時的に残せます。

## 発行が必要なコマンド

### CRA のまま運用する場合

```bash
cd reactlab
npm install
npm start
```

### Vite へ移行する場合（最小例）

```bash
cd reactlab
npm uninstall react-scripts
npm install -D vite @vitejs/plugin-react
```

`package.json` の scripts と `index.html` / エントリポイント構成を Vite 形式へ変更後、以下で起動します。

```bash
npm run dev
```
