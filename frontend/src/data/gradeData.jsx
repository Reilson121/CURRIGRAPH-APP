// Mapeamento real extraído do seu disciplinas.csv
export const DISCIPLINAS_REAIS = [
  { id: 'F105287', nome: 'Fundamentos de Programação', periodo: 1, tipo: 'Técnica', carga: '80h' },
  { id: 'F105988', nome: 'Fundamentos da Matemática Computacional', periodo: 1, tipo: 'Técnica', carga: '40h' },
  { id: 'F105996', nome: 'Fundamentos p/ Computação e Arq. de Computadores', periodo: 1, tipo: 'Básica', carga: '80h' },
  { id: 'F106003', nome: 'Inglês para Computação', periodo: 1, tipo: 'Humanas', carga: '80h' },
  { id: 'H108879', nome: 'Filosofia e Cidadania', periodo: 1, tipo: 'Humanas', carga: '80h' },
  { id: 'F106011', nome: 'Laboratório de Programação', periodo: 2, tipo: 'Técnica', carga: '80h' },
  { id: 'F106020', nome: 'Estrutura de Dados', periodo: 2, tipo: 'Técnica', carga: '80h' },
  { id: 'F106038', stroke: 'Sistemas Digitais', periodo: 2, tipo: 'Básica', nome: 'Sistemas Digitais', carga: '80h' },
  { id: 'F106046', nome: 'Cálculo para Computação I', periodo: 2, tipo: 'Básica', carga: '80h' },
  { id: 'H108607', nome: 'Metodologia Científica', periodo: 2, tipo: 'Humanas', carga: '80h' },
  { id: 'F101060', nome: 'Estatística Computacional', periodo: 3, tipo: 'Básica', carga: '80h' },
  { id: 'F105333', nome: 'Projeto de Ideação de Software', periodo: 3, tipo: 'Técnica', carga: '40h' },
  { id: 'F106054', nome: 'Design de Artefatos Digitais', periodo: 3, tipo: 'Técnica', carga: '40h' },
  { id: 'F106062', nome: 'Cálculo para Computação II', periodo: 3, tipo: 'Básica', carga: '80h' },
  { id: 'F106070', nome: 'Estrutura de Dados Avançada', periodo: 3, tipo: 'Técnica', carga: '80h' },
  { id: 'H113040', nome: 'Criatividade e Inovação', periodo: 3, tipo: 'Humanas', carga: '80h' },
  { id: 'F101427', nome: 'Teoria dos Grafos', periodo: 4, tipo: 'Técnica', carga: '80h' },
  { id: 'F101494', nome: 'Engenharia de Software', periodo: 4, tipo: 'Técnica', carga: '80h' },
  { id: 'F106089', nome: 'Desenvolvimento Orientado a Objeto', periodo: 4, tipo: 'Técnica', carga: '80h' },
  { id: 'F106097', nome: 'Sistemas Operacionais', periodo: 4, tipo: 'Técnica', carga: '80h' },
  { id: 'H115484', nome: 'Experiência Extensionista I', periodo: 4, tipo: 'Humanas', carga: '80h' },
  { id: 'F103713', nome: 'Redes de Computadores', periodo: 5, tipo: 'Técnica', carga: '80h' },
  { id: 'F106100', nome: 'Laboratório de Engenharia de Software', periodo: 5, tipo: 'Técnica', carga: '80h' },
  { id: 'F106119', nome: 'Modelagem de Dados', periodo: 5, tipo: 'Técnica', carga: '80h' }
];

// Mapeamento real extraído do seu prerequisitos.csv
export const PREREQUISITOS_REAIS = [
  { origem: 'F105287', destino: 'F106011' }, // Fund. Programação -> Lab. Programação
  { origem: 'F105988', destino: 'F106046' }, // Fund. Matemática -> Cálculo I
  { origem: 'F106046', destino: 'F106062' }, // Cálculo I -> Cálculo II
  { origem: 'F106020', destino: 'F106070' }, // Estrutura Dados -> Estrutura Avançada
  { origem: 'F106011', destino: 'F106089' }, // Lab. Prog -> Dev. Orientado Objeto
  { origem: 'F105996', destino: 'F106097' }, // Arq. Computadores -> Sistemas Operacionais
  { origem: 'F101494', destino: 'F106100' }  // Eng. Software -> Lab. Eng. Software
];