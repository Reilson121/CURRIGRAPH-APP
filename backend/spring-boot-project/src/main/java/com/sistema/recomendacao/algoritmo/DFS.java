package com.sistema.recomendacao.algoritmo;

import com.sistema.recomendacao.grafo.GrafoCurricular;
import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.repository.DisciplinaRepository;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Busca em Profundidade (DFS) sobre o GrafoCurricular.
 */
@Component
public class DFS {

    private final GrafoCurricular grafo;
    private final DisciplinaRepository repository;

    public DFS(GrafoCurricular grafo, DisciplinaRepository repository) {
        this.grafo      = grafo;
        this.repository = repository;
    }

    /** DFS simples a partir de um código; retorna todos os vértices alcançáveis. */
    public List<String> executar(String codigoInicio) {
        if (!grafo.contemDisciplina(codigoInicio))
            throw new IllegalArgumentException("Disciplina não encontrada: " + codigoInicio);
        Set<String> visitados = new LinkedHashSet<>();
        dfsRec(codigoInicio, visitados);
        return new ArrayList<>(visitados);
    }

    private void dfsRec(String codigo, Set<String> visitados) {
        if (visitados.contains(codigo)) return;
        visitados.add(codigo);
        for (String suc : grafo.getSucessores(codigo)) dfsRec(suc, visitados);
    }

    /** Verifica existência de caminho entre dois vértices. */
    public boolean existeCaminho(String origem, String destino) {
        return buscaCaminho(origem, destino, new HashSet<>());
    }

    private boolean buscaCaminho(String atual, String destino, Set<String> visitados) {
        if (atual.equals(destino)) return true;
        if (visitados.contains(atual)) return false;
        visitados.add(atual);
        for (String s : grafo.getSucessores(atual))
            if (buscaCaminho(s, destino, visitados)) return true;
        return false;
    }

    /**
     * Pré-requisitos transitivos via query nativa no banco
     * (aproveita o CTE recursivo do repositório).
     */
    public List<Disciplina> prerequisitosTransitivos(String codigo) {
        if (!grafo.contemDisciplina(codigo))
            throw new IllegalArgumentException("Disciplina não encontrada: " + codigo);
        return repository.findPrerequisitosTransitivos(codigo);
    }

    /** Detecta ciclos no grafo em memória. */
    public boolean temCiclo() {
        Set<String> visitados   = new HashSet<>();
        Set<String> emRecursao = new HashSet<>();
        for (String cod : grafo.getVertices().keySet())
            if (!visitados.contains(cod) && dfsCiclo(cod, visitados, emRecursao)) return true;
        return false;
    }

    private boolean dfsCiclo(String cod, Set<String> vis, Set<String> rec) {
        vis.add(cod); rec.add(cod);
        for (String s : grafo.getSucessores(cod)) {
            if (!vis.contains(s) && dfsCiclo(s, vis, rec)) return true;
            if (rec.contains(s)) return true;
        }
        rec.remove(cod);
        return false;
    }
}
