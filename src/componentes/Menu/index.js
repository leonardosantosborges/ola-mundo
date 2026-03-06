import styles from "./menu.module.css";
import MenuLink from "../MenuLink";

export default function Menu() {
  return (
    <header>
      <nav className={styles.navegacao}>
        <MenuLink children="Inicio" to="/"></MenuLink>

        <MenuLink children="Sobre Mim" to="/sobremim"></MenuLink>
      </nav>
    </header>
  );
}
