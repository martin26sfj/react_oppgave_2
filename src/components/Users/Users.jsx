import { useState } from "react";
import styles from "./Users.module.css";

// Utgangspunktet — skal ikke endres direkte (oppgavekrav)
const mockData = [
  { username: "Ola Normann", email: "ola.normann@norge.no" },
  { username: "Torleif", email: "torleif@kodehode.no" },
  { username: "Jan Egil", email: "jan.egil@kodehode.no" },
  { username: "Sander", email: "sander@kodehode.no" },
];

function Users() {
  // Initialiserer state med mockData — mockData selv forblir uendret
  const [brukere, setBrukere] = useState(mockData);

  // Holder styr på hva som skrives i inputfeltene
  const [nyttNavn, setNyttNavn] = useState("");
  const [nyEpost, setNyEpost] = useState("");

  // Legger til ny bruker i listen
  function leggTilBruker() {
    if (!nyttNavn.trim() || !nyEpost.trim()) return;

    const nyBruker = { username: nyttNavn, email: nyEpost };
    setBrukere([...brukere, nyBruker]);

    // Tømmer inputfeltene etter at bruker er lagt til
    setNyttNavn("");
    setNyEpost("");
  }

  return (
    <section className={styles.seksjon}>
      <h2 className={styles.tittel}>👥 Brukere</h2>

      {/* Liste over eksisterende brukere */}
      <ul className={styles.liste}>
        {brukere.map((bruker, index) => (
          <li key={index} className={styles.brukerKort}>
            <span className={styles.navn}>{bruker.username}</span>
            <span className={styles.epost}>{bruker.email}</span>
          </li>
        ))}
      </ul>

      {/* Skjema for å legge til ny bruker */}
      <div className={styles.skjema}>
        <input
          className={styles.input}
          type="text"
          placeholder="Brukernavn"
          value={nyttNavn}
          onChange={(e) => setNyttNavn(e.target.value)}
        />
        <input
          className={styles.input}
          type="email"
          placeholder="E-post"
          value={nyEpost}
          onChange={(e) => setNyEpost(e.target.value)}
        />
        <button className={styles.knapp} onClick={leggTilBruker}>
          Legg til bruker
        </button>
      </div>
    </section>
  );
}

export default Users;