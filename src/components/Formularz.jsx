export default function Formularz() {
  return (
    <div className="formularz">
      <form>
        <label htmlFor="tytul">Tytuł:</label>
        <input type="text" placeholder="Tytuł" className="form-control" onChange={() => {}} />
        <label htmlFor="przedmiot">Przedmiot:</label>
        <select className="form-select" onChange={() => {}}>
          <option value="">Wybierz przedmiot</option>
          <option value="Język polski">Język polski</option>
          <option value="Matematyka">Matematyka</option>
          <option value="Chemia">Chemia</option>
          <option value="Fizyka">Fizyka</option>
          <option value="Biologia">Biologia</option>
        </select>
        <label htmlFor="klasa">Klasa:</label>
        <select className="form-select" onChange={() => {}}>
          <option value="">Wybierz klasę</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        <label htmlFor="cena">Cena:</label>
        <input type="number" placeholder="Cena" className="form-control" onChange={() => {}} />
        <label htmlFor="stan">Stan:</label>
        <select className="form-select" onChange={() => {}}>
          <option value="">Wybierz stan</option>
          <option value="bardzo dobry">Bardzo dobry</option>
          <option value="dobry">Dobry</option>
          <option value="zniszczony">Zniszczony</option>
        </select>
        <input type="checkbox" id="czySprzedane" className="form-check-input" onChange={() => {}} />
        <label htmlFor="czySprzedane">Czy sprzedane</label>
        <br />
        <button type="submit">Dodaj</button>
      </form>
    </div>
  );
}
