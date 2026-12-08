import useState from "react";
import Naglowek from "./components/Naglowek.jsx";
import "./App.css";
import KartaOgloszenia from "./components/KartaOgloszenia.jsx";
import Formularz from "./components/Formularz.jsx";
import dane from "./dane.js";

function App() {

  // let [listaKsiazek, setListaKsiazek] = useState(dane);

  return (
    <>
      <Naglowek />

      <div className="container">
        <div className="row g-3">
          {dane.map((ksiazka) => (
            <KartaOgloszenia
              key={ksiazka.id}
              tytul={ksiazka.tytul}
              przedmiot={ksiazka.przedmiot}
              klasa={ksiazka.klasa}
              cena={ksiazka.cena}
              stan={ksiazka.stan}
              czySprzedane={ksiazka.czySprzedane}
            />
          ))}
        </div>
      </div>

<br />
<br />

      <Formularz />
    </>
  );
}

export default App;
