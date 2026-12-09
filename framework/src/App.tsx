import { LoginForm } from './components/LoginForm/LoginForm';
import './App.css';

export function App() {
  return (
    <div className="app">
      <header className="header">
        <p>Самостоятельная работа на курсе Разработка на JS</p>
      </header>

      <main className="main">
        <LoginForm />
      </main>

      <footer className="footer">
        <address>© 2026 Учебный новогодний проект. Сделано с любовью и мандаринами 🍊.</address>
        <a href="https://github.com/daalkhazova/JavaScript-project.git" target="_blank" rel="noreferrer">
          Мой репозиторий
        </a>
      </footer>
    </div>
  );
}

export default App;

