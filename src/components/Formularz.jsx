import useState from "react";

export default function Formularz() {

    const [tytul, setTytul] = useState("");

    function onTitleChanged(e) {
        setTytul(e.target.value);
    }

  return (
    <div className="formularz">

      <form>

        <label htmlFor="tytul">Tytuł:</label>
        <input type="text" id="tytul" placeholder="Tytuł" className="form-control" value={tytul} onChange={onTitleChanged} />

        <label htmlFor="przedmiot">Przedmiot:</label>
        <select className="form-select" id="przedmiot" value="" onChange={() => {}}>
          <option value="">Wybierz przedmiot</option>
          <option value="polski">Język polski</option>
          <option value="angielski">Język angielski</option>
          <option value="matematyka">Matematyka</option>
          <option value="chemia">Chemia</option>
          <option value="fizyka">Fizyka</option>
          <option value="biologia">Biologia</option>
        </select>

        <label htmlFor="klasa">Klasa:</label>
        <select className="form-select" id="klasa" value="" onChange={() => {}}>
          <option value="">Wybierz klasę</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <label htmlFor="cena">Cena:</label>
        <input type="number" id="cena" placeholder="Cena" className="form-control" value="" onChange={() => {}} />

        <label htmlFor="stan">Stan:</label>
        <select className="form-select" id="stan" value="" onChange={() => {}}>
          <option value="">Wybierz stan</option>
          <option value="bardzo dobry">Bardzo dobry</option>
          <option value="dobry">Dobry</option>
          <option value="zniszczony">Zniszczony</option>
        </select>

        <input type="checkbox" id="czySprzedane" className="form-check-input" checked={false} onChange={() => {}} />
        <label htmlFor="czySprzedane">Czy sprzedane</label>

        <br />

        <button type="submit" onClick={(e) => e.preventDefault()}>Dodaj</button>
      </form>
    </div>
  );
}
