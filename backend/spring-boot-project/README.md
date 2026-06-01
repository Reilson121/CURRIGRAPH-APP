# Sistema de Recomendação Curricular — Spring Boot

**Curso:** Ciência da Computação – Noite | **Currículo:** 2221  
**Instituição:** Centro Universitário Tiradentes (UNIT)

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Spring Boot 3.2 |
| ORM | Spring Data JPA / Hibernate |
| Banco produção | **PostgreSQL** |
| Banco dev/teste | **H2** (em memória) |
| Migrations | **Flyway** |
| API | REST (Spring MVC) |
| Algoritmos | DFS + Kahn Topological Sort |

---

## Estrutura do Projeto

```
src/main/java/com/sistema/recomendacao/
├── RecomendacaoCurricularApplication.java
│
├── model/
│   ├── TipoDisciplina.java   (BASICA | TECNICA | OPTATIVA | EXTENSAO)
│   ├── Modalidade.java       (N=Normal | H=Híbrida | O=Online | E=Extensão)
│   └── Disciplina.java       (@Entity – tabela `disciplina`)
│
├── repository/
│   └── DisciplinaRepository.java   (Spring Data JPA + queries nativas)
│
├── grafo/
│   └── GrafoCurricular.java  (@Component – grafo em memória construído do banco)
│
├── algoritmo/
│   ├── DFS.java              (@Component)
│   └── KahnTopologicalSort.java  (@Component)
│
├── sistema/
│   └── SistemaAcademico.java (@Service – lógica de recomendação)
│
├── controller/
│   ├── DisciplinaController.java    (GET /api/disciplinas/...)
│   └── RecomendacaoController.java  (POST /api/recomendacao/...)
│
└── config/
    ├── CurriculoConfig.java         (CommandLineRunner – inicializa grafo)
    └── GlobalExceptionHandler.java  (HTTP 400/404/409/500)

src/main/resources/
├── application.properties          (PostgreSQL – produção)
├── application-dev.properties      (H2 – desenvolvimento local)
└── db/migration/
    ├── V1__criar_tabelas.sql        (tabelas disciplina + prerequisito)
    └── V2__seed_curriculo_unit_cc2221.sql  (grade completa – 9 períodos)
```

---

## Configuração do Banco

### Produção (PostgreSQL)

1. Crie o banco:
```sql
CREATE DATABASE curriculo_db;
```

2. Ajuste `application.properties` se necessário:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/curriculo_db
spring.datasource.username=postgres
spring.datasource.password=postgres
```

3. O **Flyway** cria as tabelas e insere toda a grade automaticamente na primeira execução.

### Desenvolvimento (H2 — sem instalar PostgreSQL)

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

Console H2 disponível em: `http://localhost:8080/h2-console`  
JDBC URL: `jdbc:h2:mem:curriculo_db`

---

## Como Executar

```bash
# Produção (PostgreSQL deve estar rodando)
mvn spring-boot:run

# Desenvolvimento (H2 em memória)
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Testes
mvn test
```

---

## Grade Curricular Carregada (CC-2221 UNIT)

| Per. | Disciplinas |
|------|-------------|
| 1 | Fund. Programação, Fund. Mat. Computacional, Fund. p/ Computação e Arq., Inglês para Computação, Filosofia e Cidadania |
| 2 | Lab. Programação¹, Estrutura de Dados, Sistemas Digitais, Cálculo I¹, Metodologia Científica |
| 3 | Estatística Computacional, Projeto de Ideação, Design de Artefatos, Cálculo II¹, ED Avançada¹, Criatividade e Inovação |
| 4 | Teoria dos Grafos, Engenharia de Software, DOO¹, Sistemas Operacionais¹, Exp. Extensionista I |
| 5 | Redes de Computadores, Lab. Eng. Software¹, Modelagem de Dados, Fund. Antrop./Sociológicos, Exp. Extensionista II¹ |
| 6 | Lab. Banco de Dados¹, Programação Web¹, IHC, Cloud Computing¹, Exp. Extensionista III¹ |
| 7 | Inteligência Artificial, Dev. Móveis¹, Proc. Imagem/Comp. Gráfica, Compiladores, Exp. Extensionista IV¹ |
| 8 | Machine Learning¹, Desenvolvimento Seguro¹, Programação Avançada¹, Exp. Extensionista V¹, Optativa 1 |
| 9 | Tópicos Especiais, TCC, Direito Digital, Estágio Supervisionado |

¹ Possui pré-requisito(s)

---

## Endpoints REST

### Disciplinas

| Método | URL | Descrição |
|--------|-----|-----------|
| GET | `/api/disciplinas` | Lista todas |
| GET | `/api/disciplinas/{codigo}` | Busca por código |
| GET | `/api/disciplinas/periodo/{n}` | Filtra por período |
| GET | `/api/disciplinas/tipo/{tipo}` | Filtra por tipo (BASICA/TECNICA/OPTATIVA/EXTENSAO) |
| GET | `/api/disciplinas/{codigo}/prerequisitos-transitivos` | Pré-requisitos diretos + indiretos |
| GET | `/api/disciplinas/ordem-topologica` | Sequência ideal de estudo (Kahn) |
| GET | `/api/disciplinas/fluxo-por-periodo` | Agrupado por período |
| GET | `/api/disciplinas/estatisticas` | Estatísticas gerais |
| POST | `/api/disciplinas/reconstruir-grafo` | Força rebuild do grafo em memória |

### Recomendação

| Método | URL | Body | Descrição |
|--------|-----|------|-----------|
| POST | `/api/recomendacao/proximas` | `["F105287"]` | Próximas disciplinas disponíveis |
| POST | `/api/recomendacao/proximas/tipo?tipo=TECNICA` | `["F105287"]` | Filtrado por tipo |
| POST | `/api/recomendacao/verificar/{codigo}` | `["F105287"]` | Pode matricular? |
| POST | `/api/recomendacao/progresso` | `["F105287","F106011"]` | % de conclusão |

### Exemplos rápidos

```bash
# Disciplinas do 4º período
curl http://localhost:8080/api/disciplinas/periodo/4

# Aluno cursou o 1º período completo — o que pode cursar agora?
curl -X POST http://localhost:8080/api/recomendacao/proximas \
  -H "Content-Type: application/json" \
  -d '["F105287","F105988","F105996","F106003","H108879"]'

# Pode se matricular em Programação Web?
curl -X POST http://localhost:8080/api/recomendacao/verificar/F106135 \
  -H "Content-Type: application/json" \
  -d '["F105287","F106011","F106089"]'

# Pré-requisitos transitivos de Machine Learning
curl http://localhost:8080/api/disciplinas/F106194/prerequisitos-transitivos
```
