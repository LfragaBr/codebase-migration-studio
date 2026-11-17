import { Component } from "react";
import { RefreshCw } from "lucide-react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-paper px-6 text-center text-ink">
          <p className="eyebrow">Algo inesperado aconteceu</p>
          <h1 className="font-display text-4xl">Erro na renderização</h1>
          <p className="max-w-md text-inkmid">
            Recarregue a página. Se o problema persistir, informe a equipe de tecnologia da igreja.
          </p>
          <button
            type="button"
            data-testid="error-reload-button"
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            <RefreshCw size={16} /> Recarregar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
