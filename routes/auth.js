const express = require('express');
const router = express.Router();
const db = require('../db');

// Página de login
router.get('/login', (req, res) => {
    res.render('login', { erro: null });
});

// Processar login
router.post('/login', (req, res) => {
    let username = req.body.username;
    let password = req.body.password;

    db.query("SELECT * FROM utilizador WHERE username = ? AND password = ?",
        [username, password],
        function(err, rows) {
            if (err) {
                res.render('login', { erro: 'Erro no servidor' });
                return;
            }
            if (rows.length > 0) {
                // Login com sucesso - guardar na sessão
                req.session.user = {
                    id: rows[0].id,
                    username: rows[0].username,
                    nome: rows[0].nome,
                    role: rows[0].role
                };
                res.redirect('/receitas');
            } else {
                res.render('login', { erro: 'Username ou password incorretos' });
            }
        }
    );
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

// Página de registo
router.get('/registar', (req, res) => {
    res.render('registar', { erro: null });
});

// Processar registo
router.post('/registar', (req, res) => {
    let username = req.body.username;
    let password = req.body.password;
    let nome = req.body.nome;

    db.query("INSERT INTO utilizador (username, password, nome) VALUES (?, ?, ?)",
        [username, password, nome],
        function(err, result) {
            if (err) {
                res.render('registar', { erro: 'Username já existe' });
                return;
            }
            res.redirect('/login');
        }
    );
});

module.exports = router;
