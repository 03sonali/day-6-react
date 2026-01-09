import './App.css';
import { Counter } from './Components/Counter';
import { useSelector } from 'react-redux';

function App() {
  const text = useSelector((state) => state.counter.text)
  return (
    <div className="App">
      <h1>{text}</h1>
      <Counter />
    </div>
  );
}

export default App;
