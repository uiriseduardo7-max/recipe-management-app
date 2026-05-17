const express = require('express');
const mustacheExpress = require('mustache-express');
const session = require('express-session');
const path = require('path');
const app = express();

// Configurar body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar sessões (para login)
app.use(session({
    secret: 'pis_receitas_2026',
    resave: false,
    saveUninitialized: false
}));

// Configurar Mustache
app.engine('mustache', mustacheExpress());
app.set('view engine', 'mustache');
app.set('views', path.join(__dirname, 'Views'));

// Configurar ficheiros estáticos (CSS, imagens)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para passar dados da sessão para todas as views
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.isAdmin = req.session.user && req.session.user.role === 'admin';
    next();
});

// Importar rotas
const authRoutes = require('./routes/auth');
const receitasRoutes = require('./routes/receitas');
const apiRoutes = require('./routes/api');

// Usar rotas
app.use('/', authRoutes);
app.use('/receitas', receitasRoutes);
app.use('/api', apiRoutes);

// Página inicial - redireciona para receitas
app.get('/', (req, res) => {
    res.redirect('/receitas');
});

// Rota de erro 404
app.use((req, res) => {
    res.status(404).render('erro', { mensagem: 'Página não encontrada' });
});

// Iniciar servidor
app.listen(8081, () => {
    console.log('Servidor iniciado em http://localhost:8081');
});
