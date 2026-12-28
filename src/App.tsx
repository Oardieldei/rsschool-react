import { Provider } from 'react-redux';
import { store } from './store';
import { Page } from './components/Page/Page';
import { ThemeProvider } from './context/theme/ThemeProvider';

export function App() {
  return (
    <ThemeProvider>
      <Provider store={store}>
        <Page />
      </Provider>
    </ThemeProvider>
  );
}
