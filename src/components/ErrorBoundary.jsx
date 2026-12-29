import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected application error' };
  }

  componentDidCatch(error, info) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container-page flex min-h-[70vh] items-center justify-center py-16">
          <div className="max-w-2xl rounded-3xl border border-red-200 bg-red-50 p-6 text-red-950 shadow-soft dark:border-red-900 dark:bg-red-950 dark:text-red-100">
            <h1 className="text-2xl font-bold">Application error</h1>
            <p className="mt-3 leading-7">
              The page failed to render. Open the browser console for details.
            </p>
            <pre className="mt-4 overflow-auto rounded-2xl bg-white p-4 text-sm dark:bg-slate-950">{this.state.message}</pre>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
