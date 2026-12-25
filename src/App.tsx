import { Provider } from 'react-redux';
import { store } from './store';

export function App() {
  return (
    <Provider store={store}>
      <main>
        <h1>Mini-shop — start here</h1>
        <p>
          Open <code>docs/TASK.md</code> for the requirements, then work through them with your AI
          assistant as a coach (see <code>AGENTS.md</code>). Log every decision in{' '}
          <code>CHANGELOG.md</code>.
        </p>
      </main>
    </Provider>
  );
}
