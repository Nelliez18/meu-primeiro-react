export function Lista({ itens }) {
  return (
    <section style={{ margin: '16px 0' }}>
      <h3>Tecnologias Estudadas:</h3>
      <ul>
        {itens.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
