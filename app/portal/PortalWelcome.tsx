"use client";

import Link from "next/link";
import PortalNav from "../../components/PortalNav";
import { PORTAL_FEEDBACK, PORTAL_PROFILE, PORTAL_SUPPORT } from "../../lib/portal";
import { usePortalUser } from "../../lib/usePortalUser";
import { useSiteLang } from "../../lib/useSiteLang";
import styles from "./portal.module.css";

const COPY = {
  en: {
    kicker: "Welcome",
    greetingNamed: "Welcome, {name}.",
    greetingPlain: "Welcome.",
    thanks:
      "Thank you for joining early as a founding member. Your presence here is a quiet gift to the catechists, parish leaders, and families this work is meant to serve.",
    launchKicker: "Getting Ready to Launch Soon",
    launchTitle: "A free library for the work of handing on the faith.",
    launchLead:
      "CatholicProjects.org is building a completely free, high-quality bilingual Religious Education library so catechists, parish leaders, and Catholic families can focus on teaching instead of hunting through outdated or paid worksheet sites.",
    launchNote:
      "The first wave of printables is still being prepared with care. Until the library opens, this page is a quiet place to settle in, complete your profile, and pray for the work ahead.",
    wave: "Wave 1 · Coming Soon",
    coming: "Coming Soon",
    categoriesTitle: "Six free categories on the way",
    categoriesLead: "These shelves will open together when Wave 1 is ready. Nothing here is clickable yet.",
    actionsTitle: "While we prepare the library",
    profileTitle: "Complete your profile",
    profileText:
      "Tell us your parish role and the ages you teach, so we can prioritize the Wave 1 packs that will serve you first.",
    profileCta: "Edit profile",
    feedbackTitle: "Share a request or a note",
    feedbackText:
      "Founding members can ask for a resource, suggest a page, or tell us what would help the parish classroom, the school, and the home.",
    feedbackCta: "Contact / Feedback",
    supportTitle: "Support the Mission",
    supportText:
      "CatholicProjects.org stays 100% free through the generosity of donors. A gift, large or small, helps keep every page open to the parish, the school, and the home.",
    supportCta: "Support the Mission",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
    categories: [
      { id: "prayers", title: "Prayers & Devotions", text: "Simple prayers, litanies, and family devotions for class and home." },
      { id: "sacraments", title: "Sacraments", text: "Pages for Baptism, Reconciliation, Holy Communion, and Confirmation." },
      { id: "saints", title: "Lives of the Saints", text: "Short saint lives that invite children to friendship with the holy ones." },
      { id: "seasons", title: "Liturgical Seasons", text: "Advent, Christmas, Lent, Easter, and the ordinary weeks of the Church year." },
      { id: "crafts", title: "Coloring & Crafts", text: "Quiet coloring pages and simple crafts for younger children." },
      { id: "guides", title: "Catechist Guides", text: "Clear helps so volunteer catechists can walk into class prepared." },
    ],
  },
  es: {
    kicker: "Bienvenida",
    greetingNamed: "Bienvenido, {name}.",
    greetingPlain: "Bienvenido.",
    thanks:
      "Gracias por unirte desde el comienzo como miembro fundador. Tu presencia aquí es un don sencillo para los catequistas, líderes parroquiales y familias a quienes este trabajo desea servir.",
    launchKicker: "Nos preparamos para abrir pronto",
    launchTitle: "Una biblioteca gratuita para la tarea de transmitir la fe.",
    launchLead:
      "CatholicProjects.org está preparando una biblioteca de educación religiosa bilingüe, completamente gratuita y de alta calidad, para que catequistas, líderes parroquiales y familias católicas puedan dedicarse a enseñar en lugar de buscar en sitios de hojas anticuadas o de pago.",
    launchNote:
      "La primera oleada de hojas para imprimir se está preparando con cuidado. Mientras se abre la biblioteca, esta página es un lugar sereno para acomodarte, completar tu perfil y rezar por el trabajo que viene.",
    wave: "Oleada 1 · Próximamente",
    coming: "Próximamente",
    categoriesTitle: "Seis categorías gratuitas en camino",
    categoriesLead: "Estos estantes se abrirán juntos cuando la Oleada 1 esté lista. Por ahora nada aquí se puede abrir.",
    actionsTitle: "Mientras preparamos la biblioteca",
    profileTitle: "Completa tu perfil",
    profileText:
      "Cuéntanos tu función en la parroquia y las edades que enseñas, para priorizar los paquetes de la Oleada 1 que más te sirvan.",
    profileCta: "Editar perfil",
    feedbackTitle: "Comparte una petición o una nota",
    feedbackText:
      "Los miembros fundadores pueden pedir un recurso, sugerir una página o decirnos qué ayudaría al aula parroquial, la escuela y el hogar.",
    feedbackCta: "Contacto",
    supportTitle: "Apoyar la misión",
    supportText:
      "CatholicProjects.org permanece 100% gratuito gracias a la generosidad de los donantes. Un donativo, grande o pequeño, ayuda a mantener cada página abierta a la parroquia, la escuela y el hogar.",
    supportCta: "Apoyar la misión",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa · A.M.D.G.",
    categories: [
      { id: "prayers", title: "Oraciones y devociones", text: "Oraciones sencillas, letanías y devociones familiares para la clase y el hogar." },
      { id: "sacraments", title: "Sacramentos", text: "Páginas para el Bautismo, la Reconciliación, la Santa Comunión y la Confirmación." },
      { id: "saints", title: "Vidas de los santos", text: "Vidas breves de los santos que invitan a los niños a la amistad con los santos." },
      { id: "seasons", title: "Tiempos litúrgicos", text: "Adviento, Navidad, Cuaresma, Pascua y las semanas ordinarias del año de la Iglesia." },
      { id: "crafts", title: "Colorear y manualidades", text: "Páginas tranquilas para colorear y manualidades sencillas para los más pequeños." },
      { id: "guides", title: "Guías para catequistas", text: "Ayudas claras para que el catequista voluntario llegue preparado a la clase." },
    ],
  },
} as const;

const TONES = ["prayers", "sacraments", "saints", "seasons", "crafts", "guides"] as const;

export default function PortalWelcome() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { displayName, profile } = usePortalUser();
  const greetingName = profile.full_name.trim() || displayName;
  const greeting = greetingName ? t.greetingNamed.replace("{name}", greetingName) : t.greetingPlain;

  return (
    <div className={styles.page}>
      <PortalNav />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{greeting}</h1>
          <p className={styles.thanks}>{t.thanks}</p>
        </section>

        <section className={styles.launch} aria-labelledby="launch-title">
          <p className={styles.kicker}>{t.launchKicker}</p>
          <h2 id="launch-title">{t.launchTitle}</h2>
          <p>{t.launchLead}</p>
          <p className={styles.launchNote}>{t.launchNote}</p>
        </section>

        <section className={styles.wave} aria-labelledby="wave-title">
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>{t.wave}</p>
            <h2 id="wave-title">{t.categoriesTitle}</h2>
            <p>{t.categoriesLead}</p>
          </div>
          <div className={styles.grid}>
            {t.categories.map((category, index) => (
              <article
                key={category.id}
                className={`${styles.card} ${styles[TONES[index]]}`}
                aria-disabled="true"
              >
                <span className={styles.badge}>{t.coming}</span>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.actions} aria-labelledby="actions-title">
          <h2 id="actions-title">{t.actionsTitle}</h2>
          <div className={styles.actionGrid}>
            <Link className={styles.actionCard} href={PORTAL_PROFILE}>
              <h3>{t.profileTitle}</h3>
              <p>{t.profileText}</p>
              <span>{t.profileCta}</span>
            </Link>
            <Link className={styles.actionCard} href={PORTAL_FEEDBACK}>
              <h3>{t.feedbackTitle}</h3>
              <p>{t.feedbackText}</p>
              <span>{t.feedbackCta}</span>
            </Link>
            <Link className={styles.actionCard} href={PORTAL_SUPPORT}>
              <h3>{t.supportTitle}</h3>
              <p>{t.supportText}</p>
              <span>{t.supportCta}</span>
            </Link>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}
