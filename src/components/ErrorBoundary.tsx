import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error): void {
    console.error('CharacterSheet render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return <div>Error rendering character sheet: {this.state.error?.message}</div>;
    }

    return this.props.children;
  }
}
