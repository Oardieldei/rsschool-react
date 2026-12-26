import { Provider } from 'react-redux';
import { store } from './store';
import { Page } from './components/Page/Page';

export function App() {
  return (
    <Provider store={store}>
      <Page />
    </Provider>
  );
}
