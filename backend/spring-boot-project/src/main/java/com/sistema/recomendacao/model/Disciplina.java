package com.sistema.recomendacao.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/**
 * Entidade JPA que representa uma disciplina do currículo.
 *
 * Persistida na tabela {@code disciplina}.
 * Os pré-requisitos são modelados como auto-relacionamento N:N via {@code prerequisito}.
 */
@Entity
@Table(name = "disciplina")
public class Disciplina {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String nome;

    @Min(1) @Max(10)
    @Column(nullable = false)
    private int periodo;

    @Positive
    @Column(nullable = false)
    private int creditos;

    @Positive
    @Column(name = "carga_horaria", nullable = false)
    private int cargaHoraria;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoDisciplina tipo;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Modalidade modalidade;

    /** Campo auxiliar: área / laboratório / trilha, dependendo do tipo. */
    @Column(length = 200)
    private String extra;

    /**
     * Disciplinas que são pré-requisito DESTA disciplina.
     * Relação lida diretamente da tabela {@code prerequisito}.
     */
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "prerequisito",
        joinColumns        = @JoinColumn(name = "codigo_dep",  referencedColumnName = "codigo"),
        inverseJoinColumns = @JoinColumn(name = "codigo_pre",  referencedColumnName = "codigo")
    )
    private List<Disciplina> prerequisitos = new ArrayList<>();

    /**
     * Disciplinas que DEPENDEM desta (ela é pré-requisito delas).
     */
    @ManyToMany(mappedBy = "prerequisitos", fetch = FetchType.LAZY)
    private List<Disciplina> dependentes = new ArrayList<>();

    // ── construtores ──────────────────────────────────────────────────────────

    protected Disciplina() {}

    public Disciplina(String codigo, String nome, int periodo, int creditos,
                      int cargaHoraria, TipoDisciplina tipo, Modalidade modalidade, String extra) {
        this.codigo       = codigo;
        this.nome         = nome;
        this.periodo      = periodo;
        this.creditos     = creditos;
        this.cargaHoraria = cargaHoraria;
        this.tipo         = tipo;
        this.modalidade   = modalidade;
        this.extra        = extra;
    }

    // ── getters / setters ─────────────────────────────────────────────────────

    public Long getId() { return id; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public int getPeriodo() { return periodo; }
    public void setPeriodo(int periodo) { this.periodo = periodo; }
    public int getCreditos() { return creditos; }
    public void setCreditos(int creditos) { this.creditos = creditos; }
    public int getCargaHoraria() { return cargaHoraria; }
    public void setCargaHoraria(int cargaHoraria) { this.cargaHoraria = cargaHoraria; }
    public TipoDisciplina getTipo() { return tipo; }
    public void setTipo(TipoDisciplina tipo) { this.tipo = tipo; }
    public Modalidade getModalidade() { return modalidade; }
    public void setModalidade(Modalidade modalidade) { this.modalidade = modalidade; }
    public String getExtra() { return extra; }
    public void setExtra(String extra) { this.extra = extra; }
    public List<Disciplina> getPrerequisitos() { return prerequisitos; }
    public List<Disciplina> getDependentes() { return dependentes; }

    // ── helpers ───────────────────────────────────────────────────────────────

    public List<String> getCodigosPrerequisitos() {
        return prerequisitos.stream().map(Disciplina::getCodigo).toList();
    }

    // ── Object ────────────────────────────────────────────────────────────────

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Disciplina d)) return false;
        return Objects.equals(codigo, d.codigo);
    }

    @Override
    public int hashCode() { return Objects.hash(codigo); }

    @Override
    public String toString() {
        return String.format("[%s] %s – Per.%d | %s | %s | %dh",
                codigo, nome, periodo, tipo, modalidade, cargaHoraria);
    }
}
