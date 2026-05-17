const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',       // XAMPP por defeito não tem password
    database: 'bd_receitas'
});

connection.connect(function(err) {
    if (err) {
        console.log('Erro ao ligar à base de dados: ' + err);
        return;
    }
    console.log('Base de dados ligada com sucesso!');
});

module.exports = connection;
