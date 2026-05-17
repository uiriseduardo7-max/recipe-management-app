const express = require('express');
const router = express.Router();
const db = require('../db');

// ==========================================
// API REST - Receitas (JSON)
// ==========================================

// GET /api/receitas - Listar todas
router.get('/receitas', (req, res) => {
    db.query("SELECT r.*, c.nome AS categoria_nome FROM receita r LEFT JOIN categoria c ON r.categoria_id = c.id",
        function(err, rows) {
            if (err) {
                res.json({ erro: 'Erro ao carregar receitas' });
                return;
            }
            res.json(rows);
        }
    );
});

// GET /api/receitas/:id - Obter uma receita
router.get('/receitas/:id', (req, res) => {
    db.query("SELECT r.*, c.nome AS categoria_nome FROM receita r LEFT JOIN categoria c ON r.categoria_id = c.id WHERE r.id = ?",
        [req.params.id],
        function(err, rows) {
            if (err || rows.length === 0) {
                res.json({ erro: 'Receita não encontrada' });
                return;
            }
            res.json(rows[0]);
        }
    );
});

// POST /api/receitas - Criar nova receita
router.post('/receitas', (req, res) => {
    let dados = req.body;
    db.query("INSERT INTO receita (nome, autor, ingredientes, descricao, dificuldade, categoria_id, tempo, custo) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [dados.nome, dados.autor, dados.ingredientes, dados.descricao, dados.dificuldade, dados.categoria_id, dados.tempo, dados.custo],
        function(err, result) {
            if (err) {
                res.json({ erro: 'Erro ao criar receita' });
                return;
            }
            res.json({ mensagem: 'Receita criada!', id: result.insertId });
        }
    );
});

// PUT /api/receitas/:id - Atualizar receita
router.put('/receitas/:id', (req, res) => {
    let dados = req.body;
    db.query("UPDATE receita SET nome = ?, autor = ?, ingredientes = ?, descricao = ?, dificuldade = ?, categoria_id = ?, tempo = ?, custo = ? WHERE id = ?",
        [dados.nome, dados.autor, dados.ingredientes, dados.descricao, dados.dificuldade, dados.categoria_id, dados.tempo, dados.custo, req.params.id],
        function(err, result) {
            if (err) {
                res.json({ erro: 'Erro ao atualizar receita' });
                return;
            }
            res.json({ mensagem: 'Receita atualizada!' });
        }
    );
});

// DELETE /api/receitas/:id - Apagar receita
router.delete('/receitas/:id', (req, res) => {
    db.query("DELETE FROM receita WHERE id = ?", [req.params.id], function(err, result) {
        if (err) {
            res.json({ erro: 'Erro ao apagar receita' });
            return;
        }
        res.json({ mensagem: 'Receita apagada!' });
    });
});

// ==========================================
// API REST - Categorias
// ==========================================

// GET /api/categorias - Listar todas
router.get('/categorias', (req, res) => {
    db.query("SELECT * FROM categoria", function(err, rows) {
        res.json(rows);
    });
});

// ==========================================
// SERVIÇO COMPOSTO - Buscar receita externa (TheMealDB)
// ==========================================
router.get('/externa/random', (req, res) => {
    const https = require('https');
    https.get('https://www.themealdb.com/api/json/v1/1/random.php', (response) => {
        let data = '';
        response.on('data', (chunk) => { data += chunk; });
        response.on('end', () => {
            try {
                let meal = JSON.parse(data);
                res.json(meal);
            } catch (e) {
                res.json({ erro: 'Erro ao obter receita externa' });
            }
        });
    }).on('error', (err) => {
        res.json({ erro: 'Erro na API externa' });
    });
});

module.exports = router;
