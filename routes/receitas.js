const express = require('express');
const router = express.Router();
const db = require('../db');

// Middleware - verificar se está autenticado
function verificarLogin(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
}

// Middleware - verificar se é admin
function verificarAdmin(req, res, next) {
    if (req.session.user && req.session.user.role === 'admin') {
        next();
    } else {
        res.redirect('/receitas');
    }
}

// ==========================================
// FRONTOFFICE - Listar receitas (público)
// ==========================================
router.get('/', (req, res) => {
    db.query("SELECT r.*, c.nome AS categoria_nome FROM receita r LEFT JOIN categoria c ON r.categoria_id = c.id ORDER BY r.data_criacao DESC",
        function(err, rows) {
            if (err) {
                res.render('erro', { mensagem: 'Erro ao carregar receitas' });
                return;
            }
            res.render('receitas', {
                receitas: rows,
                user: req.session.user || null,
                isAdmin: req.session.user && req.session.user.role === 'admin'
            });
        }
    );
});

// FRONTOFFICE - Ver detalhe de uma receita
router.get('/ver/:id', (req, res) => {
    db.query("SELECT r.*, c.nome AS categoria_nome FROM receita r LEFT JOIN categoria c ON r.categoria_id = c.id WHERE r.id = ?",
        [req.params.id],
        function(err, rows) {
            if (err || rows.length === 0) {
                res.render('erro', { mensagem: 'Receita não encontrada' });
                return;
            }
            res.render('detalhe-receita', {
                receita: rows[0],
                user: req.session.user || null
            });
        }
    );
});

// ==========================================
// BACKOFFICE - Criar receita (precisa login)
// ==========================================
router.get('/nova', verificarLogin, (req, res) => {
    db.query("SELECT * FROM categoria", function(err, categorias) {
        res.render('nova-receita', {
            categorias: categorias,
            user: req.session.user
        });
    });
});

// Processar criação
router.post('/nova', verificarLogin, (req, res) => {
    let dados = req.body;
    db.query("INSERT INTO receita (nome, autor, ingredientes, descricao, dificuldade, categoria_id, tempo, custo) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [dados.nome, dados.autor, dados.ingredientes, dados.descricao, dados.dificuldade, dados.categoria_id, dados.tempo, dados.custo],
        function(err, result) {
            if (err) {
                res.render('erro', { mensagem: 'Erro ao criar receita' });
                return;
            }
            res.redirect('/receitas');
        }
    );
});

// BACKOFFICE - Editar receita
router.get('/editar/:id', verificarLogin, (req, res) => {
    db.query("SELECT * FROM receita WHERE id = ?", [req.params.id], function(err, rows) {
        if (err || rows.length === 0) {
            res.render('erro', { mensagem: 'Receita não encontrada' });
            return;
        }
        db.query("SELECT * FROM categoria", function(err, categorias) {
            res.render('editar-receita', {
                receita: rows[0],
                categorias: categorias,
                user: req.session.user
            });
        });
    });
});

// Processar edição
router.post('/editar/:id', verificarLogin, (req, res) => {
    let dados = req.body;
    db.query("UPDATE receita SET nome = ?, autor = ?, ingredientes = ?, descricao = ?, dificuldade = ?, categoria_id = ?, tempo = ?, custo = ? WHERE id = ?",
        [dados.nome, dados.autor, dados.ingredientes, dados.descricao, dados.dificuldade, dados.categoria_id, dados.tempo, dados.custo, req.params.id],
        function(err, result) {
            if (err) {
                res.render('erro', { mensagem: 'Erro ao atualizar receita' });
                return;
            }
            res.redirect('/receitas');
        }
    );
});

// BACKOFFICE - Apagar receita
router.get('/apagar/:id', verificarAdmin, (req, res) => {
    db.query("DELETE FROM receita WHERE id = ?", [req.params.id], function(err, result) {
        res.redirect('/receitas');
    });
});

module.exports = router;
