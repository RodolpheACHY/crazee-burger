import { useState } from "react";
import LoginPages from "./components/pages/LoginPage";

function App() {
  // 1. On crée l'état pour stocker le contenu de l'input
  const [prenom, setPrenom] = useState("");

  // 2. La fonction qui sera appelée au clic sur le bouton
  const handleDisplayAlert = () => {
    alert(`Bonjour ${prenom} !`);
  };

  // 3. La fonction qui récupère chaque lettre tapée
  const handleChange = (event) => {
    setPrenom(event.target.value);
  };
  return (
    <div className="App">
      <LoginPage />
      <h1>Bienvenue chez nous !</h1>
      <h2>Connectez-vous</h2>
      <form>
        <input
          type="text"
          placeholder="Entrez votre prénom..."
          value={prenom}
          onChange={handleChange}
          required
        />
        <button type="submit" onClick={handleDisplayAlert}>
          {" "}
          Acccédez à votre espace{" "}
        </button>
      </form>
    </div>
  );
}

export default App;
