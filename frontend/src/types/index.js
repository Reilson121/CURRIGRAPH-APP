/**
 * @typedef {'NUCLEO'|'HUMANIDADES'|'OPTATIVA'|'EXTENSIONISTA'} TipoDisciplina
 * @typedef {'PRESENCIAL'|'EAD'|'HIBRIDA'} Modalidade
 * @typedef {'concluida'|'disponivel'|'bloqueada'} StatusDisciplina
 */

/**
 * @typedef {Object} Disciplina
 * @property {number} id
 * @property {string} codigo
 * @property {string} nome
 * @property {number} periodo
 * @property {number} creditos
 * @property {number} cargaHoraria
 * @property {TipoDisciplina} tipo
 * @property {Modalidade} modalidade
 * @property {string|null} extra
 * @property {string[]} codigosPrerequisitos
 */

/**
 * @typedef {Object} Prerequisito
 * @property {string} origem   - código do pré-requisito
 * @property {string} destino  - código da disciplina que exige
 */

/**
 * @typedef {Object} Estatisticas
 * @property {number} totalDisciplinas
 * @property {number} totalPrerequisitos
 * @property {boolean} contemCiclos
 * @property {Record<string,number>} disciplinasPorTipo
 * @property {Record<string,number>} disciplinasPorPeriodo
 */

/**
 * @typedef {Object} Progresso
 * @property {number} disciplinasCursadas
 * @property {number} totalDisciplinas
 * @property {string} percentualConcluido
 */

/**
 * @typedef {Object} VerificacaoMatricula
 * @property {string} disciplina
 * @property {boolean} pode
 * @property {string[]} prerequisitosFaltando
 */

export {}