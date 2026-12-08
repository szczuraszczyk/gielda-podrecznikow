export default function KartaOgloszenia(props) {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card">
        <h5>{props.tytul}</h5>
        <p>Przedmiot: {props.przedmiot}</p>
        <p>Klasa: {props.klasa}</p>
        <p>Cena: {props.cena} zł</p>
        <p>Stan: {props.stan}</p>
        <p>Czy sprzedane: {props.czySprzedane ? "Tak" : "Nie"}</p>
      </div>
    </div>
  );
}
