export function Card({ titulo, descricao }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', margin: '12px 0' }}>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  );
}
