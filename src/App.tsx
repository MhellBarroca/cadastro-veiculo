return (
  <div style={containerStyle}>
    <form onSubmit={handleSubmit(onSubmit)} style={formStyle}>
      <h2 style={{ marginBottom: "20px" }}>Cadastro de Veículo</h2>

      <input placeholder="Nome" {...register("nome")} />
      {errors.nome && <span style={errorStyle}>{errors.nome.message}</span>}

      <input
        type="number"
        placeholder="Ano"
        {...register("ano", { valueAsNumber: true })}
      />
      {errors.ano && <span style={errorStyle}>{errors.ano.message}</span>}

      <input placeholder="Marca" {...register("marca")} />
      {errors.marca && <span style={errorStyle}>{errors.marca.message}</span>}

      <input placeholder="Modelo" {...register("modelo")} />
      {errors.modelo && <span style={errorStyle}>{errors.modelo.message}</span>}

      <input value="VERMELHA" readOnly />

      <button type="submit">Cadastrar</button>
    </form>
  </div>
);
