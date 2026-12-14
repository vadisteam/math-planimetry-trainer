function ErrorMessage({ message = "Произошла неизвестная ошибка." }) {
  return <section className="error-message" role="alert"><h2>Не удалось открыть тренажёр</h2><p>{message}</p></section>;
}
export default ErrorMessage;
