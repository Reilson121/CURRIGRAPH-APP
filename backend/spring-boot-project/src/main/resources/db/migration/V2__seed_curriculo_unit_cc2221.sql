-- ─────────────────────────────────────────────────────────────────────────────
-- V2 - Seed: Grade Curricular - Ciência da Computação UNIT - Currículo 2221
-- ─────────────────────────────────────────────────────────────────────────────

-- ── PERÍODO 1 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F105287','Fundamentos de Programação',           1,4,80,'BASICA',  'N','Programação'),
('F105988','Fundamentos da Matemática Computacional',1,2,40,'BASICA','N','Matemática'),
('F105996','Fundamentos p/ Computação e Arq. de Computadores',1,4,80,'BASICA','H','Hardware'),
('F106003','Inglês para Computação',               1,4,80,'BASICA',  'H','Linguagens'),
('H108879','Filosofia e Cidadania',                1,4,80,'BASICA',  'O','Humanidades');

-- ── PERÍODO 2 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F106011','Laboratório de Programação',           2,4,80,'TECNICA', 'N','Lab Programação'),
('F106020','Estrutura de Dados',                   2,4,80,'TECNICA', 'N','Lab Computação'),
('F106038','Sistemas Digitais',                    2,4,80,'BASICA',  'H','Hardware'),
('F106046','Cálculo para Computação I',            2,4,80,'BASICA',  'H','Matemática'),
('H108607','Metodologia Científica',               2,4,80,'BASICA',  'O','Humanidades');

-- ── PERÍODO 3 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F101060','Estatística Computacional',            3,4,80,'BASICA',  'H','Matemática'),
('F105333','Projeto de Ideação de Software',       3,2,40,'TECNICA', 'N','Engenharia'),
('F106054','Design de Artefatos Digitais',         3,2,40,'TECNICA', 'N','Design'),
('F106062','Cálculo para Computação II',           3,4,80,'BASICA',  'H','Matemática'),
('F106070','Estrutura de Dados Avançada',          3,4,80,'TECNICA', 'H','Lab Computação'),
('H113040','Criatividade e Inovação',              3,4,80,'BASICA',  'O','Humanidades');

-- ── PERÍODO 4 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F101427','Teoria dos Grafos',                    4,4,80,'BASICA',  'H','Matemática'),
('F101494','Engenharia de Software',               4,4,80,'TECNICA', 'H','Engenharia'),
('F106089','Desenvolvimento Orientado a Objeto',   4,4,80,'TECNICA', 'N','Lab Programação'),
('F106097','Sistemas Operacionais',                4,4,80,'TECNICA', 'N','Lab Sistemas'),
('H115484','Experiência Extensionista I',          4,4,80,'EXTENSAO','E','Extensão');

-- ── PERÍODO 5 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F103713','Redes de Computadores',                5,4,80,'TECNICA', 'H','Lab Redes'),
('F106100','Laboratório de Engenharia de Software',5,4,80,'TECNICA', 'N','Lab Engenharia'),
('F106119','Modelagem de Dados',                   5,4,80,'TECNICA', 'H','Lab BD'),
('H108828','Fundamentos Antropológicos e Sociológicos',5,4,80,'BASICA','O','Humanidades'),
('H115522','Experiência Extensionista II',         5,4,80,'EXTENSAO','E','Extensão');

-- ── PERÍODO 6 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F106127','Laboratório de Banco de Dados',        6,4,80,'TECNICA', 'N','Lab BD'),
('F106135','Programação Web',                      6,4,80,'TECNICA', 'N','Lab Web'),
('F106143','Interface Humano Computador',          6,4,80,'TECNICA', 'H','UX/UI'),
('F106151','Cloud Computing',                      6,4,80,'TECNICA', 'H','Lab Cloud'),
('H115557','Experiência Extensionista III',        6,4,80,'EXTENSAO','E','Extensão');

-- ── PERÍODO 7 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F105848','Inteligência Artificial',              7,4,80,'TECNICA', 'N','Lab IA'),
('F106160','Desenvolvimento para Dispositivos Móveis',7,4,80,'TECNICA','N','Lab Mobile'),
('F106178','Processamento de Imagem e Computação Gráfica',7,4,80,'TECNICA','H','Lab Gráfica'),
('F106186','Compiladores',                         7,4,80,'TECNICA', 'H','Lab Compiladores'),
('H115638','Experiência Extensionista IV',         7,4,80,'EXTENSAO','E','Extensão');

-- ── PERÍODO 8 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F106194','Machine Learning',                     8,4,80,'TECNICA', 'N','Lab IA'),
('F106208','Desenvolvimento Seguro',               8,4,80,'TECNICA', 'N','Lab Segurança'),
('F106216','Programação Avançada',                 8,4,80,'TECNICA', 'H','Lab Programação'),
('H116162','Experiência Extensionista V',          8,4,80,'EXTENSAO','E','Extensão'),
('OPT0001','Optativa 1',                           8,4,80,'OPTATIVA','O','Optativas');

-- ── PERÍODO 9 ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('F102202','Tópicos Especiais em Computação',      9,4,80,'TECNICA', 'N','Tópicos'),
('F104957','TCC',                                  9,2,40,'TECNICA', 'N','TCC'),
('F106232','Direito Digital',                      9,2,40,'BASICA',  'N','Humanidades'),
('F106240','Estágio Supervisionado',               9,2,40,'TECNICA', 'N','Estágio');

-- ── OPTATIVAS ─────────────────────────────────────────────────────────────────
INSERT INTO disciplina (codigo,nome,periodo,creditos,carga_horaria,tipo,modalidade,extra) VALUES
('H110997','Empreendedorismo',                     8,4,80,'OPTATIVA','O','Negócios'),
('H109719','Relações Étnico-Raciais',              8,4,80,'OPTATIVA','O','Humanidades'),
('H112353','História e Cultura Afro-Brasileira e Africana',8,4,80,'OPTATIVA','O','Humanidades'),
('H112086','Libras',                               8,4,80,'OPTATIVA','O','Humanidades');

-- ─────────────────────────────────────────────────────────────────────────────
-- PRÉ-REQUISITOS (conforme PDF)
-- ─────────────────────────────────────────────────────────────────────────────

-- Período 2
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F105287','F106011'),   -- Fund. Programação → Lab Programação
('F105988','F106046');   -- Fund. Mat. Computacional → Cálculo I

-- Período 3
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F106046','F106062'),   -- Cálculo I → Cálculo II
('F106020','F106070');   -- Estrutura de Dados → ED Avançada

-- Período 4
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F106011','F106089'),   -- Lab Programação → Des. Orientado a Objeto
('F105996','F106097');   -- Fund. Computação e Arq. → Sistemas Operacionais

-- Período 5
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F101494','F106100'),   -- Engenharia de Software → Lab Eng. Software
('H115484','H115522');   -- Exp. Extensionista I → II

-- Período 6
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F106119','F106127'),   -- Modelagem de Dados → Lab Banco de Dados
('F106089','F106135'),   -- DOO → Programação Web
('F103713','F106151'),   -- Redes → Cloud Computing
('H115484','H115557');   -- Exp. Extensionista I → III

-- Período 7
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F106089','F106160'),   -- DOO → Des. Dispositivos Móveis
('H115484','H115638');   -- Exp. Extensionista I → IV

-- Período 8
INSERT INTO prerequisito (codigo_pre, codigo_dep) VALUES
('F101060','F106194'),   -- Estatística Computacional → Machine Learning
('F106089','F106208'),   -- DOO → Desenvolvimento Seguro
('F105287','F106216'),   -- Fund. Programação → Prog. Avançada
('F106011','F106216'),   -- Lab Programação → Prog. Avançada
('F106089','F106216'),   -- DOO → Prog. Avançada
('F106135','F106216'),   -- Prog. Web → Prog. Avançada
('F106160','F106216'),   -- Des. Móveis → Prog. Avançada
('H115484','H116162');   -- Exp. Extensionista I → V
