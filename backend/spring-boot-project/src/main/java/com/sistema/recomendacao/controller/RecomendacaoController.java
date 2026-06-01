package com.sistema.recomendacao.controller;

import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.model.TipoDisciplina;
import com.sistema.recomendacao.sistema.SistemaAcademico;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/recomendacao")
@CrossOrigin(origins = "*")
public class RecomendacaoController {

    private final SistemaAcademico sistema;

    public RecomendacaoController(SistemaAcademico sistema) {
        this.sistema = sistema;
    }

    /** POST /api/recomendacao/proximas  body: ["F105287","F106011"] */
    @PostMapping("/proximas")
    public List<Disciplina> proximas(@RequestBody Set<String> cursados) {
        return sistema.recomendarProximas(cursados);
    }

    /** POST /api/recomendacao/proximas/tipo?tipo=TECNICA */
    @PostMapping("/proximas/tipo")
    public List<Disciplina> proximasPorTipo(@RequestBody Set<String> cursados,
                                            @RequestParam TipoDisciplina tipo) {
        return sistema.recomendarPorTipo(cursados, tipo);
    }

    /** POST /api/recomendacao/verificar/{codigo} */
    @PostMapping("/verificar/{codigo}")
    public Map<String, Object> verificar(@PathVariable String codigo,
                                         @RequestBody Set<String> cursados) {
        return sistema.verificarMatricula(codigo, cursados);
    }

    /** POST /api/recomendacao/progresso */
    @PostMapping("/progresso")
    public Map<String, Object> progresso(@RequestBody Set<String> cursados) {
        double pct = sistema.calcularProgresso(cursados);
        return Map.of(
            "disciplinasCursadas", cursados.size(),
            "totalDisciplinas",    sistema.listarTodas().size(),
            "percentualConcluido", String.format("%.1f%%", pct)
        );
    }
}
