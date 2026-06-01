-- ─────────────────────────────────────────────────────────────────────────────
-- V1 - Estrutura base do Sistema de Recomendação Curricular
-- Curso: Ciência da Computação - UNIT (currículo 2221)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE disciplina (
    id          BIGSERIAL    PRIMARY KEY,
    codigo      VARCHAR(20)  NOT NULL UNIQUE,
    nome        VARCHAR(200) NOT NULL,
    periodo     INT          NOT NULL CHECK (periodo BETWEEN 1 AND 10),
    creditos    INT          NOT NULL,
    carga_horaria INT        NOT NULL,
    tipo        VARCHAR(20)  NOT NULL,          -- BASICA | TECNICA | OPTATIVA | EXTENSAO
    modalidade  VARCHAR(10)  NOT NULL,          -- N=Normal H=Híbrida O=Online E=Extensão
    extra       VARCHAR(200)                    -- área / laboratório / trilha
);

CREATE TABLE prerequisito (
    id              BIGSERIAL PRIMARY KEY,
    codigo_pre      VARCHAR(20) NOT NULL REFERENCES disciplina(codigo) ON DELETE CASCADE,
    codigo_dep      VARCHAR(20) NOT NULL REFERENCES disciplina(codigo) ON DELETE CASCADE,
    CONSTRAINT uq_pre_dep UNIQUE (codigo_pre, codigo_dep)
);

CREATE INDEX idx_disciplina_periodo   ON disciplina(periodo);
CREATE INDEX idx_disciplina_tipo      ON disciplina(tipo);
CREATE INDEX idx_prerequisito_pre     ON prerequisito(codigo_pre);
CREATE INDEX idx_prerequisito_dep     ON prerequisito(codigo_dep);
