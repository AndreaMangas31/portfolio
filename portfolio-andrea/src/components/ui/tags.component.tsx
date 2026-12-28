/** Lista de tecnologías en mono verde separada por «·». */
export const Tags = ({ items }: { items: readonly string[] }) => (
  <div className="tags">{items.join(" · ")}</div>
);
