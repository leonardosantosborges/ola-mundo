import styles from "./Banner.module.css";
import circuloColorido from "assets/circulo_colorido.png";
import minhaFoto from "assets/minha_foto.png";

export default function Banner() {
  return (
    <div className={styles.banner}>
      <div className={styles.apresentacao}>
        <h1 className={styles.titulo}>Olá, Mundo!</h1>

        <p className={styles.paragrafo}>
          Boas vindas ao meu espaço pessoal! Eu sou Leonardo Borges,
          desenvolvedor full stack. Aqui estou praticando vários conhecimentos
          em React :)
        </p>
      </div>

      <div className={styles.imagens}>
        <img
          className={styles.circuloColorido}
          src={circuloColorido}
          aria-hidden={true}
          alt="Circulo colorido"
        ></img>

        <img
          className={styles.minhaFoto}
          src={minhaFoto}
          alt="Foto do Leonardo Borges"
        ></img>
      </div>
    </div>
  );
}
