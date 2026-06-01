package com.sistema.recomendacao.config;

import com.sistema.recomendacao.grafo.GrafoCurricular;
import com.sistema.recomendacao.repository.DisciplinaRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Inicialização do grafo em memória após o Flyway ter criado/populado o banco.
 *
 * Não lê mais CSVs — o seed está no V2__seed_curriculo_unit_cc2221.sql.
 */
@Configuration
public class CurriculoConfig {

    private static final Logger log = LoggerFactory.getLogger(CurriculoConfig.class);

    @Bean
    public CommandLineRunner inicializarGrafo(GrafoCurricular grafo, DisciplinaRepository repo) {
        return args -> {
            log.info("=== Inicializando grafo curricular a partir do banco ===");
            grafo.reconstruir();
            log.info("=== Grafo pronto: {} disciplinas, {} arestas ===",
                    grafo.totalDisciplinas(), grafo.totalArestas());
        };
    }
}
