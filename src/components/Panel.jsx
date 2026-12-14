function Panel({ title, children }) {
  if (!title) return <section className="panel" role="status">Заголовок панели не задан.</section>;
  return <section className="panel"><h2>{title}</h2>{children}</section>;
}
export default Panel;
