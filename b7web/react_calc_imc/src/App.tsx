import styles from "./App.module.css";
import poweredImage from "./assets/powered_Kleber.png";

function App() {
  return (
    <div className={styles.main}>
      <header>
        <div className={styles.headerContainer}>
          <img src={poweredImage} width={150} alt="" />
        </div>
      </header>
    </div>
  );
}

export default App;
