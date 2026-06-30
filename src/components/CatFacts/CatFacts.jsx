import { useState, useEffect } from "react";
import styles from "./CatFacts.module.css";

function CatFacts() {
  // Tre tilstander: loading, feilmelding og selve faktaene
  const [fakta, setFakta] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Henter data fra API når komponenten monteres
  useEffect(() => {
    fetch("https://catfact.ninja/facts?limit=5")
      .then((res) => {
        if (!res.ok) throw new Error("Noe gikk galt med API-spørringen.");
        return res.json();
      })
      .then((data) => {
        setFakta(data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className={styles.seksjon}>
      <h2 className={styles.tittel}>🐱 Kattfakta</h2>

      {loading && <p className={styles.status}>Loading...</p>}
      {error && <p className={styles.feil}>{error}</p>}

      {/* Mapper gjennom fakta og viser dem som en liste */}
      {!loading && !error && (
        <ul className={styles.liste}>
          {fakta.map((item, index) => (
            <li key={index} className={styles.faktaKort}>
              {item.fact}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CatFacts;