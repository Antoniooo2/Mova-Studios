import {
  Megaphone,
  MonitorSmartphone,
  CircleCheck,
  Ear,
  PencilRuler,
  Code,
  Handshake,
} from "lucide-react";
import styles from "./QueHacemos.module.css";

const servicios = [
  {
    icono: Megaphone,
    titulo: "Campañas de marketing",
    texto:
      "Conectamos tu marca con las personas indicadas mediante mensajes claros y visuales memorables.",
    puntos: [
      "Estrategia digital y calendario de contenido",
      "Gestión creativa de redes sociales",
      "Identidad visual y branding de marca",
      "Publicidad digital orientada a conversión",
    ],
  },
  {
    icono: MonitorSmartphone,
    titulo: "Apps para negocios",
    texto:
      "Desarrollamos herramientas digitales a medida para simplificar tu operación y mejorar la experiencia de tus clientes.",
    puntos: [
      "Apps móviles y web a medida",
      "Sistemas de gestión e inventario",
      "Tiendas online rápidas y seguras",
      "Plataformas de turnos y reservas",
    ],
  },
];

const pasos = [
  {
    icono: Ear,
    titulo: "Escuchamos",
    texto: "Entendemos tu negocio, tus clientes y tus metas reales.",
  },
  {
    icono: PencilRuler,
    titulo: "Diseñamos",
    texto: "Definimos la identidad, el flujo y los prototipos visuales.",
  },
  {
    icono: Code,
    titulo: "Construimos",
    texto: "Desarrollamos tu app o campaña con código limpio y foco en detalle.",
  },
  {
    icono: Handshake,
    titulo: "Acompañamos",
    texto: "Medimos resultados y evolucionamos juntos después del lanzamiento.",
  },
];

export default function QueHacemos() {
  return (
    <section className={styles.seccion} id="que-hacemos">
      <div className={styles.contenedor}>
        <p className={styles.sobretitulo}>Qué hacemos</p>
        <h2 className={styles.titulo}>
          Dos caminos pensados para
          <br />
          hacer crecer tu negocio
        </h2>

        <div className={styles.servicios}>
          {servicios.map((s) => (
            <article key={s.titulo} className={styles.tarjeta}>
              <span className={styles.cajaIcono}>
                <s.icono size={22} />
              </span>
              <h3 className={styles.tarjetaTitulo}>{s.titulo}</h3>
              <p className={styles.tarjetaTexto}>{s.texto}</p>
              <ul className={styles.lista}>
                {s.puntos.map((punto) => (
                  <li key={punto}>
                    <CircleCheck size={18} strokeWidth={1.75} />
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <hr className={styles.linea} />

        <div className={styles.cabeceraProceso}>
          <div>
            <p className={styles.sobretitulo}>Proceso</p>
            <h2 className={styles.subtitulo}>Cómo trabajamos</h2>
          </div>
          <p className={styles.introProceso}>
            Un ritmo transparente de principio a fin, con comunicación directa
            en cada etapa.
          </p>
        </div>

        <div className={styles.proceso}>
          {pasos.map((p) => (
            <article key={p.titulo} className={styles.paso}>
              <p.icono size={24} />
              <h3 className={styles.pasoTitulo}>{p.titulo}</h3>
              <p className={styles.pasoTexto}>{p.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}