const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "CanalDenunciasDB"
});

connection.connect((err) => {
    if (err) {
        console.error("Erro ao conectar ao banco:", err);
        return;
    }
    console.log("✅ Conectado ao banco de dados!");
});

module.exports = connection;