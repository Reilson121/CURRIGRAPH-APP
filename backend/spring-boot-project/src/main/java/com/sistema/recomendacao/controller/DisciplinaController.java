package com.sistema.recomendacao.controller;

import com.sistema.recomendacao.grafo.GrafoCurricular;
import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.model.TipoDisciplina;
import com.sistema.recomendacao.sistema.SistemaAcademico;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/disciplinas")
@CrossOrigin(origins = "*")
public class DisciplinaController {

    private final SistemaAcademico sistema;
    private final GrafoCurricular  grafo;

    public DisciplinaController(SistemaAcademico sistema, GrafoCurricular grafo) {
        this.sistema = sistema;
        this.grafo   = grafo;
    }

    @GetMapping
    public List<Disciplina> listarTodas() { return sistema.listarTodas(); }

    @GetMapping("/{codigo}")
    public ResponseEntity<Disciplina> buscar(@PathVariable String codigo) {
        return sistema.buscarPorCodigo(codigo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/periodo/{periodo}")
    public List<Disciplina> porPeriodo(@PathVariable int periodo) {
        return sistema.listarPorPeriodo(periodo);
    }

    @GetMapping("/tipo/{tipo}")
    public List<Disciplina> porTipo(@PathVariable TipoDisciplina tipo) {
        return sistema.listarPorTipo(tipo);
    }

    @GetMapping("/{codigo}/prerequisitos-transitivos")
    public ResponseEntity<List<Disciplina>> transitivos(@PathVariable String codigo) {
        try {
            return ResponseEntity.ok(sistema.prerequisitosTransitivos(codigo));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/ordem-topologica")
    public List<Disciplina> ordemTopologica() { return sistema.obterOrdemTopologica(); }

    @GetMapping("/fluxo-por-periodo")
    public Map<Integer, List<Disciplina>> fluxo() { return sistema.obterFluxoPorPeriodo(); }

    @GetMapping("/estatisticas")
    public Map<String, Object> estatisticas() { return sistema.estatisticasCurriculo(); }

    /** Força a reconstrução do grafo em memória (útil após edições no banco). */
    @PostMapping("/reconstruir-grafo")
    public ResponseEntity<String> reconstruirGrafo() {
        grafo.reconstruir();
        return ResponseEntity.ok("Grafo reconstruído com " + grafo.totalDisciplinas() + " disciplinas.");
    }
}
