
const mysql = require("mysql2/promise");

const connection = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "blog_db",
});

console.log("db pool creato");

module.exports = connection;