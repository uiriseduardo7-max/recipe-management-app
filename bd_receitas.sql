CREATE DATABASE IF NOT EXISTS bd_receitas;
USE bd_receitas;

-- Tabela de utilizadores
CREATE TABLE utilizador (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'user'
);

-- Tabela de categorias
CREATE TABLE categoria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);

-- Tabela de receitas
CREATE TABLE receita (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    ingredientes TEXT NOT NULL,
    descricao TEXT NOT NULL,
    dificuldade VARCHAR(20) NOT NULL,
    categoria_id INT,
    tempo INT NOT NULL,
    custo DECIMAL(6,2) NOT NULL,
    imagem VARCHAR(255),
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
);

-- Dados iniciais - Utilizadores
INSERT INTO utilizador (username, password, nome, role) VALUES
('admin', 'admin123', 'Administrador', 'admin'),
('uiris', '1234', 'Uiris Eduardo', 'user');

-- Dados iniciais - Categorias
INSERT INTO categoria (nome) VALUES
('Prato Principal'),
('Sobremesa'),
('Entrada'),
('Sopa'),
('Snack');

-- Dados iniciais - Receitas
INSERT INTO receita (nome, autor, ingredientes, descricao, dificuldade, categoria_id, tempo, custo, imagem) VALUES
('Bacalhau à Brás', 'Chef Manuel', 'Bacalhau desfiado, batata palha, ovos, cebola, azeitonas, salsa', 'Demolhar o bacalhau. Desfiar. Fritar a cebola, juntar o bacalhau e a batata palha. Envolver os ovos batidos.', 'Fácil', 1, 45, 12.50, NULL),
('Pastel de Nata', 'Chef Maria', 'Massa folhada, leite, açúcar, gemas, farinha, canela, limão', 'Fazer o creme com leite, açúcar, gemas e farinha. Forrar as formas com massa folhada. Verter o creme e levar ao forno a 250°C.', 'Médio', 2, 60, 8.00, NULL),
('Caldo Verde', 'Chef António', 'Batata, couve galega, chouriço, cebola, alho, azeite', 'Cozer as batatas com cebola e alho. Triturar. Juntar a couve cortada fina e o chouriço. Regar com azeite.', 'Fácil', 4, 30, 5.00, NULL),
('Francesinha', 'Chef Porto', 'Pão de forma, bife, linguiça, salsicha, fiambre, queijo, molho especial, ovo, batatas fritas', 'Montar camadas de carnes no pão. Cobrir com queijo e levar ao forno. Cobrir com molho quente. Servir com ovo e batatas.', 'Difícil', 1, 90, 15.00, NULL);
