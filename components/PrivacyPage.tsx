import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import styles from "./privacyPage.module.css";

const COPY = {
  en: {
    title: "Privacy",
    intro: "CatholicProjects.org is a free Catholic resource site. We only collect what is needed to run the free library.",
    items: [
      ["Browsing:", "You can browse the site without sharing your name or email. We keep anonymous counts of pages opened and a few key buttons clicked, with no name, email, or account attached."],
      ["Free account:", "If you create an account to print worksheets, we keep your email and any profile details you choose to add (such as your name, parish, or grade level), along with which sheets you download. If you check the weekly Church-year note box, we keep that choice."],
      ["Requests & emails:", "If you sign up for updates or send a worksheet request or message, we keep what you send so we can reply or fulfill it."],
      ["Donations:", "If you support the mission, your payment is handled securely by Stripe. We never see or store your card number."],
      ["Sharing:", "Using the Share or Copy link button collects nothing."],
    ],
    close: "We never sell your information. If you want your account or information removed, email",
  },
  es: {
    title: "Privacidad",
    intro: "CatholicProjects.org es un sitio gratuito de recursos católicos. Solo guardamos lo necesario para mantener la biblioteca gratuita.",
    items: [
      ["Visitas:", "Puedes recorrer el sitio sin dar tu nombre ni tu correo. Guardamos conteos anónimos de páginas abiertas y de algunos botones importantes, sin nombre, correo ni cuenta."],
      ["Cuenta gratuita:", "Si creas una cuenta para imprimir hojas, guardamos tu correo y los datos de perfil que decidas añadir (como tu nombre, parroquia o grado), junto con las hojas que descargas. Si marcas la casilla de la nota semanal del año de la Iglesia, guardamos esa elección."],
      ["Pedidos y mensajes:", "Si te suscribes o nos envías una solicitud o mensaje, guardamos lo que escribes para poder responderte."],
      ["Aportes:", "Si apoyas la misión, tu pago se procesa de forma segura a través de Stripe. Nunca vemos ni guardamos el número de tu tarjeta."],
      ["Compartir:", "Usar el botón de Compartir o Copiar enlace no guarda ningún dato."],
    ],
    close: "Nunca vendemos tu información. Si quieres eliminar tu cuenta o tus datos, escribe a",
  },
} as const;

export default function PrivacyPage({ lang }: { lang: "en" | "es" }) {
  const t = COPY[lang];

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.main}>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <ul>
          {t.items.map(([label, text]) => (
            <li key={label}>
              <strong>{label}</strong> {text}
            </li>
          ))}
        </ul>
        <p>
          {t.close} <a href="mailto:team@catholicprojects.org">team@catholicprojects.org</a>.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
