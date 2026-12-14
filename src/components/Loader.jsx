function Loader({ message = "Загружаем задания..." }) {
  return <p className="status-message" role="status">{message}</p>;
}
export default Loader;
