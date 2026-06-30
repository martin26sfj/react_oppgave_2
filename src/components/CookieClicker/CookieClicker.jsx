import { useState } from "react";
import styles from "./CookieClicker.module.css";

function CookieClicker() {
  // Holder styr på antall poeng
  const [poeng, setPoeng] = useState(0);

  return (
    <section className={styles.seksjon}>
      <h2 className={styles.tittel}>🍪 Cookie Clicker</h2>
      <p className={styles.poeng}>Poeng: {poeng}</p>
      <button className={styles.knapp} onClick={() => setPoeng(poeng + 1)}>
        <img src="cookie.png" alt="Image of a Cookie" className={styles.bilde} />
      </button>
    </section>
  );
}

export default CookieClicker;