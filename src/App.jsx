import React from "react";
import useState from "react";
import dane from "./dane.js";
import Naglowek from "./components/Naglowek";
import "./App.css";
import KartaOgloszenia from "./components/KartaOgloszenia";
import Formularz from "./components/Formularz.jsx";

function App() {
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
