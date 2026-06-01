package com.sistema.recomendacao;

import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.model.Modalidade;
import com.sistema.recomendacao.model.TipoDisciplina;
import com.sistema.recomendacao.repository.DisciplinaRepository;
import com.sistema.recomendacao.sistema.SistemaAcademico;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Testa a grade real do currículo CC-2221 (UNIT) carregada via Flyway + H2.
 * Rode com: mvn test -Dspring.profiles.active=dev
 */
@SpringBootTest
@ActiveProfiles("dev")
class SistemaAcademicoTest {

    @Autowired SistemaAcademico sistema;
    @Autowired DisciplinaRepository repo;

    @Test
    void deveTerTodasAsDisciplinas() {
        // 9 períodos + optativas = pelo menos 37 disciplinas
        assertTrue(repo.count() >= 37, "Esperado ao menos 37 disciplinas no currículo");
    }

    @Test
    void deveTerFundamentosDeProgramacaoNoPrimeiroPeriodo() {
        Optional<Disciplina> d = repo.findByCodigo("F105287");
        assertTrue(d.isPresent());
        assertEquals(1, d.get().getPeriodo());
    }

    @Test
    void labProgramacaoDeveTerFundamentosComoPrerequisito() {
        Disciplina lab = repo.findByCodigo("F106011").orElseThrow();
        List<String> pres = lab.getCodigosPrerequisitos();
        assertTrue(pres.contains("F105287"), "Lab Programação deve exigir Fundamentos de Programação");
    }

    @Test
    void progAvancadaDeveTerCincoPrerequisitos() {
        Disciplina pa = repo.findByCodigo("F106216").orElseThrow();
        assertEquals(5, pa.getPrerequisitos().size(), "Programação Avançada deve ter 5 pré-requisitos");
    }

    @Test
    void deveRecomendarDisciplinasSemPrerequisito() {
        List<Disciplina> rec = sistema.recomendarProximas(Set.of());
        // Período 1 não tem pré-requisito
        assertTrue(rec.stream().anyMatch(d -> d.getCodigo().equals("F105287")));
    }

    @Test
    void alunoComPeriodo1DevePoderCursarPeriodo2() {
        Set<String> cursados = Set.of("F105287","F105988","F105996","F106003","H108879");
        List<Disciplina> rec = sistema.recomendarProximas(cursados);
        // Lab. Programação deve aparecer
        assertTrue(rec.stream().anyMatch(d -> d.getCodigo().equals("F106011")));
        // Calc. II não deve aparecer (exige F106046 que ainda não foi cursado)
        assertFalse(rec.stream().anyMatch(d -> d.getCodigo().equals("F106062")));
    }

    @Test
    void ordemTopologicaDeveTerTodasAsDisciplinas() {
        List<Disciplina> ordem = sistema.obterOrdemTopologica();
        assertEquals(repo.count(), ordem.size());
    }

    @Test
    void naoDeveHaverCicloNoCurriculo() {
        assertFalse(sistema.curriculoTemCiclo());
    }

    @Test
    void deveCalcularProgressoCorreto() {
        Set<String> cursados = Set.of("F105287","F105988","F105996","F106003","H108879");
        double pct = sistema.calcularProgresso(cursados);
        assertTrue(pct > 0 && pct < 100);
    }

    @Test
    void prerequisitosTransitivosDeMachineLearning() {
        List<Disciplina> trans = sistema.prerequisitosTransitivos("F106194");
        // Machine Learning exige Estatística, que não tem pré-req → ao menos 1
        assertFalse(trans.isEmpty());
        assertTrue(trans.stream().anyMatch(d -> d.getCodigo().equals("F101060")));
    }
}
