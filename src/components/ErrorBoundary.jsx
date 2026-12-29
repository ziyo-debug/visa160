import { Component } from 'react';

const CHUNK_RELOAD_KEY = 'chunk-load-reloaded';

function isChunkLoadError(error) {
  const message = String(error?.message || '');
  return (
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('Importing a module script failed') ||
    message.includes('Loading chunk')
  );
}

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '', isChunkError: false };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error',
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error, info) {
    if (isChunkLoadError(error)) {
      if (!sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
        sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
        window.location.reload();
        return;
      }
    }
    console.error('Application render error:', error, info);
  }

  handleReload = () => {
    sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    sessionStorage.removeItem('vite-preload-reloaded');
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="container-page flex min-h-[70vh] items-center justify-center py-16">
          <div className="max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h1 className="text-2xl font-bold text-ink dark:text-white">
              {this.state.isChunkError ? 'A new version is available' : 'Application error'}
            </h1>
            <p className="mt-3 leading-7 text-muted dark:text-slate-300">
              {this.state.isChunkError
                ? 'The site was recently updated. Reload the page to load the latest version.'
                : 'The page failed to render. Please reload the page to try again.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primaryDark dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Reload page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
