
interface Props {
  titulo: string;
  descripcion: string;
}

function PaginaTemporal({ titulo, descripcion }: Props) {
  return (
    <section className="pagina-temporal">
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
    </section>
  );
}

export default PaginaTemporal;
