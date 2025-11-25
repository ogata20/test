# ToDoリスト 内部設計

## 1. データベーススキーマ設計

- **テーブル名:** `todos`
- **SQL CREATE文:**
  ```sql
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT '未完了',
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
  ```

- **トリガー (更新日時の自動更新):**
  ```sql
  CREATE TRIGGER IF NOT EXISTS update_todos_updated_at
  AFTER UPDATE ON todos
  FOR EACH ROW
  BEGIN
    UPDATE todos SET updated_at = datetime('now', 'localtime') WHERE id = OLD.id;
  END;
  ```

## 2. アプリケーション構造設計

```
.
├── app.js              # Expressサーバーのエントリーポイント
├── database.js         # データベース接続・初期化
├── package.json
├── node_modules/
├── controllers/
│   └── todoController.js # ビジネスロジック
├── models/
│   └── todoModel.js      # データベース操作
└── routes/
    └── todos.js          # ルーティング定義
```
