package com.sistema.recomendacao.grafo;

import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.repository.DisciplinaRepository;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Grafo em memória construído a partir dos dados do banco.
 *
 * É reconstruído sob demanda via {@link #reconstruir()}.
 * Aresta A → B: "A é pré-requisito de B".
 */
@Component
public class GrafoCurricular {

    private final DisciplinaRepository repository;

    // Código → Disciplina (cache em memória)
    private Map<String, Disciplina> vertices     = new LinkedHashMap<>();
    // Código → lista de SUCESSORES (disciplinas que dependem de A)
    private Map<String, List<String>> adjacencia = new LinkedHashMap<>();

    public GrafoCurricular(DisciplinaRepository repository) {
        this.repository = repository;
    }

    // ── construção ────────────────────────────────────────────────────────────

    /**
     * (Re)constrói o grafo a partir do banco de dados.
     * Chamado automaticamente na inicialização e após qualquer alteração.
     */
    public void reconstruir() {
        vertices.clear();
        adjacencia.clear();

        List<Disciplina> todas = repository.findAllByOrderByPeriodoAscNomeAsc();
        for (Disciplina d : todas) {
            vertices.put(d.getCodigo(), d);
            adjacencia.put(d.getCodigo(), new ArrayList<>());
        }
        // monta adjacência: para cada pré-requisito de D, adiciona aresta pre→D
        for (Disciplina d : todas) {
            for (Disciplina pre : d.getPrerequisitos()) {
                adjacencia.computeIfAbsent(pre.getCodigo(), k -> new ArrayList<>())
                          .add(d.getCodigo());
            }
        }
    }

    // ── consultas ─────────────────────────────────────────────────────────────

    public Map<String, Disciplina> getVertices() {
        if (vertices.isEmpty()) reconstruir();
        return Collections.unmodifiableMap(vertices);
    }

    public Map<String, List<String>> getAdjacencia() {
        if (adjacencia.isEmpty()) reconstruir();
        return Collections.unmodifiableMap(adjacencia);
    }

    public Optional<Disciplina> buscarPorCodigo(String codigo) {
        return Optional.ofNullable(getVertices().get(codigo));
    }

    public List<String> getSucessores(String codigo) {
        return getAdjacencia().getOrDefault(codigo, List.of());
    }

    public boolean contemDisciplina(String codigo) {
        return getVertices().containsKey(codigo);
    }

    public int totalDisciplinas() { return getVertices().size(); }
    public int totalArestas() {
        return getAdjacencia().values().stream().mapToInt(List::size).sum();
    }
}
