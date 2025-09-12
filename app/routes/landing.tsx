import { Link } from "react-router";
import styles from "./landing.module.css";

export default function Landing() {
  return (
    <div className="landing">
      <h1>Welcome to SolarMonitor</h1>
      <p>This is the landing page.</p>
      <Link to="display">
        <button className={styles.link_button}>Display</button>
      </Link>
    </div>
  );
}
