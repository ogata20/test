# ToDoリスト API外部設計

## 1. ToDo一覧取得 (GET /api/todos)
- **機能:** 登録されているすべてのToDoアイテムを取得します。
- **HTTPメソッド:** `GET`
- **URL:** `/api/todos`
- **レスポンス (成功時):** ステータスコード `200 OK` とToDoオブジェクトの配列。
  ```json
  [
      { "id": 1, "task": "牛乳を買う", "status": "未完了", "created_at": "...", "updated_at": "..." },
      { "id": 2, "task": "犬の散歩", "status": "完了", "created_at": "...", "updated_at": "..." }
  ]
  ```

## 2. ToDo作成 (POST /api/todos)
- **機能:** 新しいToDoアイテムを作成します。
- **HTTPメソッド:** `POST`
- **URL:** `/api/todos`
- **リクエストボディ:**
  ```json
  {
      "task": "新しいタスク"
  }
  ```
- **レスポンス (成功時):** ステータスコード `201 Created` と作成されたToDoオブジェクト。
  ```json
  { "id": 3, "task": "新しいタスク", "status": "未完了", "created_at": "...", "updated_at": "..." }
  ```

## 3. ToDo更新 (PUT /api/todos/:id)
- **機能:** 指定したIDのToDoアイテムを更新します。
- **HTTPメソッド:** `PUT`
- **URL:** `/api/todos/:id` (例: `/api/todos/1`)
- **リクエストボディ:**
  ```json
  {
      "task": "更新されたタスク",
      "status": "完了"
  }
  ```
- **レスポンス (成功時):** ステータスコード `200 OK` と更新後のToDoオブジェクト。
  ```json
  { "id": 1, "task": "更新されたタスク", "status": "完了", "created_at": "...", "updated_at": "..." }
  ```

## 4. ToDo削除 (DELETE /api/todos/:id)
- **機能:** 指定したIDのToDoアイテムを削除します。
- **HTTPメソッド:** `DELETE`
- **URL:** `/api/todos/:id` (例: `/api/todos/1`)
- **レスポンス (成功時):** ステータスコード `204 No Content` (ボディなし)。
