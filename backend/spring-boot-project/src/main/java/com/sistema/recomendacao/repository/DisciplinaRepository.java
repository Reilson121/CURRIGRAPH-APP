package com.sistema.recomendacao.repository;

import com.sistema.recomendacao.model.Disciplina;
import com.sistema.recomendacao.model.TipoDisciplina;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DisciplinaRepository extends JpaRepository<Disciplina, Long> {

    Optional<Disciplina> findByCodigo(String codigo);

    boolean existsByCodigo(String codigo);

    List<Disciplina> findByPeriodoOrderByNome(int periodo);

    List<Disciplina> findByTipoOrderByPeriodoAscNomeAsc(TipoDisciplina tipo);

    List<Disciplina> findAllByOrderByPeriodoAscNomeAsc();

    /**
     * Disciplinas cujos pré-requisitos estão todos dentro do conjunto {@code cursados}.
     * Retorna candidatas disponíveis para o aluno.
     */
    @Query("""
        SELECT d FROM Disciplina d
        WHERE d.codigo NOT IN :cursados
          AND (
            d.prerequisitos IS EMPTY
            OR NOT EXISTS (
                SELECT p FROM d.prerequisitos p
                WHERE p.codigo NOT IN :cursados
            )
          )
        ORDER BY d.periodo ASC, d.nome ASC
    """)
    List<Disciplina> findDisponiveis(@Param("cursados") List<String> cursados);

    /**
     * Mesma query filtrada por tipo.
     */
    @Query("""
        SELECT d FROM Disciplina d
        WHERE d.codigo NOT IN :cursados
          AND d.tipo = :tipo
          AND (
            d.prerequisitos IS EMPTY
            OR NOT EXISTS (
                SELECT p FROM d.prerequisitos p
                WHERE p.codigo NOT IN :cursados
            )
          )
        ORDER BY d.periodo ASC, d.nome ASC
    """)
    List<Disciplina> findDisponiveisPorTipo(
            @Param("cursados") List<String> cursados,
            @Param("tipo") TipoDisciplina tipo);

    /** Carrega pré-requisitos transitivos via CTE recursivo (PostgreSQL/H2). */
    @Query(value = """
        WITH RECURSIVE prereq_tree AS (
            SELECT p.codigo_pre, p.codigo_dep
            FROM prerequisito p
            WHERE p.codigo_dep = :codigo
            UNION ALL
            SELECT p2.codigo_pre, p2.codigo_dep
            FROM prerequisito p2
            INNER JOIN prereq_tree pt ON pt.codigo_pre = p2.codigo_dep
        )
        SELECT DISTINCT d.* FROM disciplina d
        INNER JOIN prereq_tree pt ON pt.codigo_pre = d.codigo
    """, nativeQuery = true)
    List<Disciplina> findPrerequisitosTransitivos(@Param("codigo") String codigo);
}
