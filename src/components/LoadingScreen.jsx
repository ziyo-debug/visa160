export default function LoadingScreen() {
  return (
    <div className="container-page flex min-h-[55vh] items-center justify-center" role="status" aria-live="polite">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-primary dark:border-slate-800 dark:border-t-blue-300" />
    </div>
  );
}
