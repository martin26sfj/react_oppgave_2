// ============================================================
//  Hooks-oppgave — CookieClicker, CatFacts, Users
//  Features: useState, useEffect, API-henting, skjemastyring
// ============================================================

import CookieClicker from "./components/CookieClicker/CookieClicker.jsx";
import CatFacts from "./components/CatFacts/CatFacts.jsx";
import Users from "./components/Users/Users.jsx";
import styles from "./App.module.css";

function App() {
  return (
    <main className={styles.app}>
      <CookieClicker />
      <CatFacts />
      <Users />
    </main>
  );
}

export default App;