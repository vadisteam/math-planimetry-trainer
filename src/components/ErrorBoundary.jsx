import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { console.error("Ошибка React-компонента:", error, info); }
  render() {
    if (this.state.hasError) return <section className="error-message" role="alert"><h2>Что-то пошло не так</h2><p>Произошла ошибка при отображении страницы. Обновите её или попробуйте позже.</p></section>;
    return this.props.children;
  }
}
export default ErrorBoundary;
