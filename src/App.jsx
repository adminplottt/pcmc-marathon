import ErrorBoundary from '@/components/common/ErrorBoundary';
import AppRouter from '@/routes/AppRouter.jsx';

function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}

export default App;
