import Chat from './Chat';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="title-container">
        <img src="/doctor-neutral.svg" alt="Doctor Icon" className="doctor-icon" />
        <h1>AI心理醫生 DR.HO</h1>
      </div>
      <Chat />
    </div>
  );
}

export default App;
