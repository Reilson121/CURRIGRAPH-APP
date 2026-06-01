# CurriGraph — Plataforma de Visualização de Grafos Curriculares

Sistema fullstack para visualização e análise da grade curricular do curso de Ciência da Computação (CCO) do Centro Universitário Tiradentes, modelada como um grafo direcionado acíclico (DAG).

## Integrantes

- João Ricardo Santana
- Leonardo Maciel da Paz
- Otávio Fernandes Santos e Silva
- Reilson Batista da Fonseca

## Disciplinas

- Teoria dos Grafos
- Desenvolvimento Orientado a Objeto
- Engenharia de Software

---

## Sobre o Projeto

O CurriGraph representa as 45 disciplinas do curso de CCO como vértices de um grafo e os pré-requisitos como arestas direcionadas. A partir dessa modelagem, o sistema aplica os algoritmos de **Kahn (BFS)** e **DFS** para ordenação topológica, identificação de gargalos curriculares e simulação de progresso acadêmico.

O currículo modelado é a grade oficial **CCO 2221** com **45 disciplinas** e **22 relações de pré-requisito** distribuídas em 9 períodos.

---

## Funcionalidades

- **Dashboard** — visão geral do currículo com métricas e progresso do aluno
- **Grafo Curricular** — visualização interativa do DAG com filtros por status (concluída, disponível, bloqueada) e painel de detalhes por disciplina
- **Execução Visual** — animação passo a passo do Kahn (BFS) e DFS com exibição do estado interno (fila/pilha, graus de entrada, ordenação sendo construída)
- **Ordenação Topológica** — exibição das duas ordenações geradas (Kahn e DFS) com explicação técnica comparativa
- **Hierarquia DFS** — estrutura curricular organizada por período e dependências
- **Análise de Gargalos** — ranking de disciplinas por impacto no currículo com gráfico de barras e níveis de criticidade
- **Simulação Acadêmica** — simulação de quais disciplinas ficam disponíveis a partir das concluídas pelo aluno
- **Detecção de Ciclos** — verificação de que o grafo é um DAG válido (sem ciclos)
- **Gestão de Disciplinas** — listagem e visualização das disciplinas por período e tipo

---

## Tecnologias

### Frontend
| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18.3 | Interface |
| Vite | 5.3 | Bundler |
| Tailwind CSS | 3.4 | Estilização |
| @xyflow/react | 12.10 | Renderização do grafo |
| Framer Motion | 11 | Animações |
| Recharts | 2.12 | Gráficos |
| React Router | 6.30 | Roteamento |
| Axios | 1.16 | Requisições HTTP |

### Backend
| Tecnologia | Versão | Uso |
|---|---|---|
| Java | 17+ | Linguagem |
| Spring Boot | 3.2 | Framework web |
| Spring Data JPA | — | Persistência |
| H2 (in-memory) | — | Banco de dados |
| Lombok | — | Redução de boilerplate |
| OpenCSV | 5.8 | Leitura dos CSVs |

---

## Estrutura do Projeto

```
currigraph-fixed/
├── frontend/                          # Aplicação React
│   └── src/
│       ├── pages/                     # Páginas da aplicação
│       │   ├── DashboardPage.jsx
│       │   ├── GrafoPage.jsx
│       │   ├── ExecucaoPage.jsx       # Execução visual passo a passo
│       │   ├── OrdenacaoPage.jsx
│       │   ├── HierarquiaPage.jsx
│       │   ├── GargalosPage.jsx
│       │   ├── SimulacaoPage.jsx
│       │   ├── CiclosPage.jsx
│       │   ├── DisciplinasPage.jsx
│       │   ├── LoginPage.jsx
│       │   └── SobrePage.jsx
│       ├── components/
│       │   ├── graph/                 # GraphCanvas, CurricularNode, GraphEdge
│       │   ├── dashboard/             # MetricCard, BottleneckCard, ProgressCard
│       │   ├── layout/                # Header, Sidebar, MainLayout
│       │   └── ui/                    # Button, Badge, Card, Input, Modal
│       ├── contexts/
│       │   ├── AuthContext.jsx        # Autenticação e usuário demo
│       │   └── GraphContext.jsx       # Estado global do grafo
│       ├── hooks/
│       │   ├── useDisciplinas.js      # Busca disciplinas (backend ou fallback)
│       │   ├── useProgresso.js
│       │   ├── useOrdenacao.js
│       │   └── useEstatistica.js
│       ├── services/
│       │   └── api.js                 # Chamadas à API REST do backend
│       ├── utils/
│       │   └── graphUtils.js          # Kahn, DFS, gargalos, estatísticas
│       └── data/
│           └── data.js                # Dados locais (fallback offline)
│
└── backend/spring-boot-project/       # API Spring Boot
    └── src/main/java/com/sistema/recomendacao/
        ├── model/
        │   ├── Disciplina.java        # Entidade principal
        │   ├── TipoDisciplina.java    # Enum: NUCLEO, HUMANIDADES, OPTATIVA, EXTENSIONISTA
        │   └── Modalidade.java
        ├── grafo/
        │   └── GrafoCurricular.java   # Estrutura do grafo (lista de adjacência)
        ├── algoritmo/
        │   ├── KahnTopologicalSort.java
        │   └── DFS.java
        ├── sistema/
        │   └── SistemaAcademico.java  # Fachada do sistema
        ├── controller/
        │   ├── DisciplinaController.java
        │   └── RecomendacaoController.java
        ├── repository/
        │   └── DisciplinaRepository.java
        ├── config/
        │   └── CurriculoConfig.java   # Inicializa o grafo ao subir
        └── dados/
            ├── disciplinas.csv        # 45 disciplinas
            └── prerequisitos.csv      # 22 pré-requisitos
```

---

## Como Executar

### Pré-requisitos

- Node.js 18+
- Java JDK 17+
- Maven 3.8+

---

### Frontend

```bash
# 1. Entrar na pasta do frontend
cd currigraph-fixed/frontend

# 2. Instalar dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse em: **http://localhost:5173**

> O frontend funciona mesmo sem o backend rodando — ele usa os dados locais da grade CCO 2221 como fallback automático.

---

### Backend

```bash
# 1. Entrar na pasta do backend
cd currigraph-fixed/backend/spring-boot-project

# 2. Compilar e executar
mvn spring-boot:run
```

A API ficará disponível em: **http://localhost:8080/api**

Console do banco H2 (em memória): **http://localhost:8080/h2-console**

---

### Login para demonstração

| Campo | Valor |
|---|---|
| Email | qualquer email |
| Senha | qualquer senha |

O sistema usa um usuário demo com o 1º e 2º períodos já concluídos.

---

## Endpoints da API

### Disciplinas — `/api/disciplinas`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/disciplinas` | Lista todas as disciplinas |
| GET | `/api/disciplinas/{codigo}` | Busca disciplina por código |
| GET | `/api/disciplinas/periodo/{n}` | Lista por período |
| GET | `/api/disciplinas/tipo/{tipo}` | Lista por tipo |
| GET | `/api/disciplinas/ordem-topologica` | Ordenação topológica (Kahn) |
| GET | `/api/disciplinas/fluxo-por-periodo` | Disciplinas agrupadas por período |
| GET | `/api/disciplinas/estatisticas` | Estatísticas do currículo |
| GET | `/api/disciplinas/{codigo}/prerequisitos-transitivos` | Pré-requisitos transitivos |
| POST | `/api/disciplinas/reconstruir-grafo` | Reconstrói o grafo em memória |

### Recomendação — `/api/recomendacao`

| Método | Endpoint | Body | Descrição |
|---|---|---|---|
| POST | `/api/recomendacao/proximas` | `["F105287", ...]` | Disciplinas disponíveis para matrícula |
| POST | `/api/recomendacao/proximas/tipo?tipo=NUCLEO` | `["F105287", ...]` | Filtra por tipo |
| POST | `/api/recomendacao/verificar/{codigo}` | `["F105287", ...]` | Verifica se pode cursar uma disciplina |
| POST | `/api/recomendacao/progresso` | `["F105287", ...]` | Calcula percentual de conclusão |

---

## Algoritmos Implementados

### Kahn (BFS)
Algoritmo iterativo baseado em grau de entrada. Processa disciplinas sem pré-requisitos pendentes usando uma fila (FIFO). Detecta ciclos se o número de disciplinas processadas for menor que o total.

- Complexidade: **O(V + E)**
- Implementado em: `KahnTopologicalSort.java` e `graphUtils.js`

### DFS (Busca em Profundidade)
Algoritmo recursivo que visita cada disciplina e a insere na ordenação ao concluir todos os seus vizinhos. Usa uma pilha (LIFO).

- Complexidade: **O(V + E)**
- Implementado em: `DFS.java` e `graphUtils.js`

---

## Dados do Currículo

| Métrica | Valor |
|---|---|
| Disciplinas (vértices) | 45 |
| Pré-requisitos (arestas) | 22 |
| Períodos | 9 |
| Disciplinas sem pré-requisito | 23 |
| Carga horária total | 3.560h |
| Currículo | CCO 2221 — Centro Universitário Tiradentes |
