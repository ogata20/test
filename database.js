const sqlite3 = require('sqlite3').verbose();

const DBSOURCE = "/tmp/todo.db";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        // Cannot open database
        console.error(err.message);
        throw err;
    } else {
        console.log('Connected to the SQLite database.');
        const createTableSql = `
            CREATE TABLE IF NOT EXISTS todos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                task TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT '未完了',
                created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
                updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
            );
        `;
        const createTriggerSql = `
            CREATE TRIGGER IF NOT EXISTS update_todos_updated_at
            AFTER UPDATE ON todos
            FOR EACH ROW
            BEGIN
                UPDATE todos SET updated_at = datetime('now', 'localtime') WHERE id = OLD.id;
            END;
        `;
        db.run(createTableSql, (err) => {
            if (err) {
                // Table already created
            } else {
                console.log("Table 'todos' created or already exists.");
            }
        });
        db.run(createTriggerSql, (err) => {
            if (err) {
                // Trigger already created
            } else {
                console.log("Trigger 'update_todos_updated_at' created or already exists.");
            }
        });
    }
});

module.exports = db;
