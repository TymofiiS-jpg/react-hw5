import apple from "../../assets/apple.svg";
import x from "../../assets/x.svg";
import google from "../../assets/google.svg";
import spotify from "../../assets/spotify.svg";
import styles from "./styles.module.css";
function SpotifySignIn() {
  return (
    <div className={styles.container}>
      <img src={spotify} className={styles.spotifyLogo} alt="Spotify" />
      <div className={styles.block}>
        <div className={styles.paragraphContainer}>
          <p className={styles.paragraphHeader}>LIFE IS WASTED ON THE LIVING</p>
          <p className={styles.paragraph}>Sign in</p>
          <p className={styles.paragraph}>with</p>
        </div>
        <div className={styles.containerLogo}>
          <img src={apple} className={styles.Logo} alt="Apple" />
          <img src={google} className={styles.Logo} alt="Google" />
          <img src={x} className={styles.Logo} alt="X" />
        </div>
      </div>
    </div>
  );
}
export default SpotifySignIn;
