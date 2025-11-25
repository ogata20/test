const db = require('../database.js');

exports.getAll = () => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM todos";
        db.all(sql, [], (err, rows) => {
            if (err) {
                reject(err);
            }
            resolve(rows);
        });
    });
};

exports.create = (task) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO todos (task) VALUES (?)";
        db.run(sql, [task], function (err) {
            if (err) {
                reject(err);
            }
            // Get the complete new todo object
            exports.getById(this.lastID).then(resolve).catch(reject);
        });
    });
};

exports.update = (id, task, status) => {
    return new Promise((resolve, reject) => {
        const sql = "UPDATE todos SET task = ?, status = ? WHERE id = ?";
        db.run(sql, [task, status, id], function (err) {
            if (err) {
                reject(err);
            }
            resolve({ id, task, status });
        });
    });
};

exports.delete = (id) => {
    return new Promise((resolve, reject) => {
        const sql = "DELETE FROM todos WHERE id = ?";
        db.run(sql, [id], function (err) {
            if (err) {
                reject(err);
            }
            resolve({ changes: this.changes });
        });
    });
};

exports.getById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM todos WHERE id = ?";
        db.get(sql, [id], (err, row) => {
            if (err) {
                reject(err);
            }
            resolve(row);
        });
    });
};
