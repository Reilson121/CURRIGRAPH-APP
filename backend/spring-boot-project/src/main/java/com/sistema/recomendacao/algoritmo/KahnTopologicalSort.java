package com.sistema.recomendacao.algoritmo;

import com.sistema.recomendacao.grafo.GrafoCurricular;
import com.sistema.recomendacao.model.Disciplina;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Ordenação Topológica pelo algoritmo de Kahn (BFS com grau de entrada).
 */
@Component
public class KahnTopologicalSort {

    private final GrafoCurricular grafo;

    public KahnTopologicalSort(GrafoCurricular grafo) {
        this.grafo = grafo;
    }

    public List<Disciplina> ordenar() {
        Map<String, Integer> grau = new LinkedHashMap<>();
        for (String cod : grafo.getVertices().keySet()) grau.put(cod, 0);
        for (Map.Entry<String, List<String>> e : grafo.getAdjacencia().entrySet())
            for (String suc : e.getValue()) grau.merge(suc, 1, Integer::sum);

        Queue<String> fila = new LinkedList<>();
        for (var e : grau.entrySet()) if (e.getValue() == 0) fila.add(e.getKey());

        List<Disciplina> ordem = new ArrayList<>();
        while (!fila.isEmpty()) {
            String atual = fila.poll();
            grafo.buscarPorCodigo(atual).ifPresent(ordem::add);
            for (String suc : grafo.getSucessores(atual)) {
                if (grau.merge(suc, -1, Integer::sum) == 0) fila.add(suc);
            }
        }

        if (ordem.size() != grafo.totalDisciplinas())
            throw new IllegalStateException("O currículo contém ciclos – ordenação topológica impossível.");
        return ordem;
    }

    public Map<Integer, List<Disciplina>> ordenarPorPeriodo() {
        Map<Integer, List<Disciplina>> mapa = new TreeMap<>();
        for (Disciplina d : ordenar())
            mapa.computeIfAbsent(d.getPeriodo(), k -> new ArrayList<>()).add(d);
        return mapa;
    }
}
