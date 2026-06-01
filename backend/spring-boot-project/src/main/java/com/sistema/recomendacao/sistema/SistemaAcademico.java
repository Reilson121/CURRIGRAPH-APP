package com.sistema.recomendacao.sistema;

import com.sistema.recomendacao.algoritmo.DFS;
import com.sistema.recomendacao.algoritmo.KahnTopologicalSort;
import com.sistema.recomendacao.grafo.GrafoCurricular;
import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.model.TipoDisciplina;
import com.sistema.recomendacao.repository.DisciplinaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class SistemaAcademico {

    private final GrafoCurricular      grafo;
    private final DFS                  dfs;
    private final KahnTopologicalSort  kahn;
    private final DisciplinaRepository repository;

    public SistemaAcademico(GrafoCurricular grafo, DFS dfs,
                            KahnTopologicalSort kahn, DisciplinaRepository repository) {
        this.grafo      = grafo;
        this.dfs        = dfs;
        this.kahn       = kahn;
        this.repository = repository;
    }

    // ── ordenação ─────────────────────────────────────────────────────────────

    public List<Disciplina> obterOrdemTopologica() { return kahn.ordenar(); }

    public Map<Integer, List<Disciplina>> obterFluxoPorPeriodo() { return kahn.ordenarPorPeriodo(); }

    // ── recomendação ──────────────────────────────────────────────────────────

    /**
     * Disciplinas disponíveis para o aluno (pré-requisitos todos satisfeitos).
     * Usa query no banco — eficiente mesmo com muitas disciplinas.
     */
    public List<Disciplina> recomendarProximas(Set<String> codigosCursados) {
        if (codigosCursados == null || codigosCursados.isEmpty()) {
            // sem histórico: devolve apenas disciplinas sem pré-requisito
            return repository.findDisponiveis(List.of());
        }
        return repository.findDisponiveis(new ArrayList<>(codigosCursados));
    }

    public List<Disciplina> recomendarPorTipo(Set<String> codigosCursados, TipoDisciplina tipo) {
        List<String> cursados = codigosCursados == null ? List.of() : new ArrayList<>(codigosCursados);
        return repository.findDisponiveisPorTipo(cursados, tipo);
    }

    // ── verificação ───────────────────────────────────────────────────────────

    public Map<String, Object> verificarMatricula(String codigo, Set<String> codigosCursados) {
        Disciplina d = repository.findByCodigo(codigo)
                .orElseThrow(() -> new NoSuchElementException("Disciplina não encontrada: " + codigo));

        List<String> faltando = d.getCodigosPrerequisitos().stream()
                .filter(p -> !codigosCursados.contains(p))
                .toList();

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("disciplina", d.getCodigo() + " – " + d.getNome());
        res.put("pode", faltando.isEmpty());
        res.put("prerequisitosFaltando", faltando);
        return res;
    }

    public List<Disciplina> prerequisitosTransitivos(String codigo) {
        return dfs.prerequisitosTransitivos(codigo);
    }

    public boolean curriculoTemCiclo() { return dfs.temCiclo(); }

    // ── progresso ─────────────────────────────────────────────────────────────

    public double calcularProgresso(Set<String> codigosCursados) {
        long total = repository.count();
        if (total == 0) return 0;
        long cursadas = codigosCursados.stream()
                .filter(repository::existsByCodigo).count();
        return (double) cursadas / total * 100.0;
    }

    // ── estatísticas ──────────────────────────────────────────────────────────

    public Map<String, Object> estatisticasCurriculo() {
        Map<String, Object> s = new LinkedHashMap<>();
        s.put("totalDisciplinas", repository.count());
        s.put("totalPrerequisitos", grafo.totalArestas());
        s.put("contemCiclos", dfs.temCiclo());

        Map<TipoDisciplina, Long> porTipo = repository.findAll().stream()
                .collect(Collectors.groupingBy(Disciplina::getTipo, Collectors.counting()));
        s.put("disciplinasPorTipo", porTipo);

        Map<Integer, Long> porPeriodo = repository.findAll().stream()
                .collect(Collectors.groupingBy(Disciplina::getPeriodo, Collectors.counting()));
        s.put("disciplinasPorPeriodo", new TreeMap<>(porPeriodo));
        return s;
    }

    // ── busca ─────────────────────────────────────────────────────────────────

    public Optional<Disciplina> buscarPorCodigo(String codigo) {
        return repository.findByCodigo(codigo);
    }

    public List<Disciplina> listarTodas() {
        return repository.findAllByOrderByPeriodoAscNomeAsc();
    }

    public List<Disciplina> listarPorPeriodo(int periodo) {
        return repository.findByPeriodoOrderByNome(periodo);
    }

    public List<Disciplina> listarPorTipo(TipoDisciplina tipo) {
        return repository.findByTipoOrderByPeriodoAscNomeAsc(tipo);
    }
}
