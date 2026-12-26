"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./landing.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--lp-serif",
});
const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--lp-sans",
});

const LOGO = "/brand/catholicprojects-logo.png";
const CONTACT = "team@catholicprojects.org";

const SOCIAL = {
  instagram: "https://instagram.com/catholicsaintstories",
  facebook: "https://www.facebook.com/people/Catholicsaintstories/61592672761916/",
  tiktok: "https://tiktok.com/@catholicsaintstories2",
  youtube: "https://youtube.com/@catholicsaintstories2",
};

const PRINTABLES = [
  {
    id: "word-search",
    tab: "Word Search",
    kicker: "Saints · Word Search",
    title: "Saint Names Word Search",
    copy: "Find the saints hidden in the letters — a quiet classroom warm-up before the feast-day story.",
    badge: "Coming soon",
  },
  {
    id: "pop-up",
    tab: "Pop-Up",
    kicker: "Saints · Pop-Up",
    title: "Saint Joseph Pop-Up",
    copy: "Color, cut, and fold a standing Saint Joseph — a hands-on craft for home altars and classroom tables.",
    badge: "Coming soon",
  },
  {
    id: "mini-book",
    tab: "Mini-Book",
    kicker: "Saints · Mini-Book",
    title: "St. Augustine Mini Stand-Up Saint",
    copy: "A printable mini-book and stand-up saint children can color, assemble, and keep.",
    badge: "Coming soon",
  },
  {
    id: "worksheet",
    tab: "Worksheet",
    kicker: "Saints · Worksheet",
    title: "Saint Feast Day Worksheet",
    copy: "A simple page for the feast: the saint’s name, patronage, and one virtue to practice this week.",
    badge: "Coming soon",
  },
] as const;

const TOPICS = [
  {
    name: "Saint Stories",
    desc: "Heroes of the faith, told simply for young hearts.",
    href: "/catholic-saint-stories/saints",
    tint: "#f4ead6",
    icon: "saint",
  },
  {
    name: "Coloring Pages",
    desc: "Saints, sacraments, and stories to color.",
    href: "/resources?category=saints",
    tint: "#f8e8e4",
    icon: "color",
  },
  {
    name: "Advent Crafts",
    desc: "Wreaths, candles, and waiting for Jesus.",
    href: "/resources?category=liturgical-seasons",
    tint: "#eee8f6",
    icon: "advent",
  },
  {
    name: "Christmas",
    desc: "The Nativity story, stars, and gifts.",
    href: "/resources?category=liturgical-seasons",
    tint: "#e7f0e4",
    icon: "star",
  },
  {
    name: "Lent",
    desc: "Prayer, fasting, and giving — made simple.",
    href: "/resources?category=liturgical-seasons",
    tint: "#efe6f4",
    icon: "lent",
  },
  {
    name: "Easter",
    desc: "Alleluia! Jesus is risen, and every child should know.",
    href: "/resources?category=liturgical-seasons",
    tint: "#e4eef6",
    icon: "easter",
  },
  {
    name: "Sacraments",
    desc: "First Communion, Reconciliation, and more.",
    href: "/resources?category=sacraments",
    tint: "#f6eedc",
    icon: "chalice",
  },
  {
    name: "Bible Stories",
    desc: "Stories from Scripture, told for kids.",
    href: "/resources?category=bible-stories",
    tint: "#f3eadc",
    icon: "bible",
  },
] as const;

function TopicIcon({ name }: { name: (typeof TOPICS)[number]["icon"] }) {
  const common = { viewBox: "0 0 64 64", fill: "none", "aria-hidden": true as const };
  switch (name) {
    case "saint":
      return (
        <svg {...common}>
          <circle cx="32" cy="18" r="10" fill="#f1d3ae" />
          <circle cx="32" cy="18" r="12.5" stroke="#c89b3c" strokeWidth="2.4" />
          <path d="M18 54c2-14 8-20 14-22 6 2 12 8 14 22" fill="#9d7728" />
          <path d="M26 34c2 3 10 3 12 0" stroke="#4a3423" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "color":
      return (
        <svg {...common}>
          <path d="M18 46c8 0 12-5 12-12a8 8 0 0 0-16 0" stroke="#c45c4a" strokeWidth="2.4" />
          <path d="m30 34 18-18a5 5 0 0 1 7 7L37 41" stroke="#9d7728" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "advent":
      return (
        <svg {...common}>
          <path d="M14 42c6-8 30-8 36 0" stroke="#4e7a47" strokeWidth="6" strokeLinecap="round" />
          <rect x="20" y="22" width="6" height="18" rx="2" fill="#7b5ea7" />
          <rect x="29" y="18" width="6" height="22" rx="2" fill="#7b5ea7" />
          <rect x="38" y="24" width="6" height="16" rx="2" fill="#d989a8" />
          <path d="M32 12c2 3 2 6 0 8-2-2-2-5 0-8Z" fill="#f2b544" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M32 10 36 24h15l-12 9 5 15-12-9-12 9 5-15-12-9h15Z" fill="#c89b3c" />
        </svg>
      );
    case "lent":
      return (
        <svg {...common}>
          <path d="M32 12v40M20 24h24" stroke="#7b5ea7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="50" r="4" fill="#9d7728" />
        </svg>
      );
    case "easter":
      return (
        <svg {...common}>
          <path d="M18 40c0-12 6-22 14-22s14 10 14 22" stroke="#5e8a55" strokeWidth="3" />
          <path d="M16 42h32" stroke="#c89b3c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="28" r="3" fill="#c89b3c" />
        </svg>
      );
    case "chalice":
      return (
        <svg {...common}>
          <path d="M20 18h24c0 12-6 18-12 18s-12-6-12-18Z" fill="#c89b3c" />
          <path d="M32 36v10M24 50h16" stroke="#9d7728" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M32 18c-8-4-18-3-22 0v28c6-3 14-3 22 2 8-5 16-5 22-2V18c-4-3-14-4-22 0Z" fill="#8a5a33" />
          <path d="M32 20v26" stroke="#f5efe3" strokeWidth="2" />
        </svg>
      );
  }
}

function PrintablePreview({ id }: { id: (typeof PRINTABLES)[number]["id"] }) {
  if (id === "mini-book") {
    return (
      <div className={styles.previewSheet}>
        <Image
          src="/resources/st-augustine-mini-stand-up-saint.png"
          alt="St. Augustine Mini Stand-Up Saint printable"
          width={420}
          height={540}
          className={styles.previewImage}
        />
      </div>
    );
  }

  if (id === "word-search") {
    const letters = "SAINTJOSEPHMARYANDREWPETERPAULMARKLUKEJOHN".split("");
    return (
      <div className={styles.previewSheet}>
        <p className={styles.sheetKicker}>CatholicProjects.org</p>
        <h3 className={styles.sheetTitle}>Saint Names</h3>
        <div className={styles.wordGrid} aria-hidden="true">
          {letters.slice(0, 36).map((letter, i) => (
            <span key={`${letter}-${i}`} className={i < 6 || i % 7 === 0 ? styles.wordHit : undefined}>
              {letter}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (id === "pop-up") {
    return (
      <div className={styles.previewSheet}>
        <p className={styles.sheetKicker}>Color · Cut · Fold · Stand</p>
        <h3 className={styles.sheetTitle}>Saint Joseph Pop-Up</h3>
        <div className={styles.popStage} aria-hidden="true">
          <svg viewBox="0 0 160 180" className={styles.popImage}>
            <ellipse cx="80" cy="168" rx="46" ry="8" fill="#e6d3ae" />
            <circle cx="80" cy="42" r="28" fill="none" stroke="#c89b3c" strokeWidth="4" />
            <circle cx="80" cy="48" r="18" fill="#f1d3ae" />
            <path d="M62 50c2-16 34-16 36 0-6-4-12-5-18-5s-12 1-18 5Z" fill="#4a3423" />
            <path d="M48 150c4-42 16-58 32-64 16 6 28 22 32 64Z" fill="#9d7728" />
            <path d="M80 92v46" stroke="#f5efe3" strokeWidth="3" />
            <rect x="54" y="150" width="52" height="14" rx="3" fill="#c89b3c" />
          </svg>
          <p>St. Joseph, pray for us.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.previewSheet}>
      <p className={styles.sheetKicker}>Feast Day Worksheet</p>
      <h3 className={styles.sheetTitle}>My Saint This Week</h3>
      <div className={styles.workLines} aria-hidden="true">
        <span>Saint’s name</span>
        <i />
        <span>Feast day</span>
        <i />
        <span>One virtue to practice</span>
        <i />
        <i />
      </div>
    </div>
  );
}

function SocialIcon({ name }: { name: keyof typeof SOCIAL }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.4" cy="7.6" r="0.9" fill="currentColor" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 4v9.2a3.8 3.8 0 1 1-3.2-3.75" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 7.2c1.3 1.6 3 2.5 5 2.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="7" width="17" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m11 10 4 2-4 2Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6L16 12h-3V10c0-.6.4-1 1-1Z" fill="currentColor" />
    </svg>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [printable, setPrintable] = useState<(typeof PRINTABLES)[number]["id"]>("pop-up");
  const active = PRINTABLES.find((item) => item.id === printable) ?? PRINTABLES[1];

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="CatholicProjects.org home">
            <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} priority className={styles.logo} />
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            <Link href="/resources">Resources</Link>
            <Link href="/catholic-saint-stories/saints">Saints</Link>
            <Link href="/catholic-saint-stories/support">Support</Link>
            <a href="#projects">About</a>
          </nav>

          <Link href="/catholic-saint-stories/saints" className={styles.headerCta}>
            Explore Saints <span aria-hidden="true">→</span>
          </Link>

          <button
            className={styles.burger}
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <div className={styles.sheet}>
            <Link href="/resources" onClick={() => setMenuOpen(false)}>Resources</Link>
            <Link href="/catholic-saint-stories/saints" onClick={() => setMenuOpen(false)}>Saints</Link>
            <Link href="/catholic-saint-stories/support" onClick={() => setMenuOpen(false)}>Support</Link>
            <a href="#projects" onClick={() => setMenuOpen(false)}>About</a>
            <Link href="/catholic-saint-stories/saints" className={styles.headerCta} onClick={() => setMenuOpen(false)}>
              Explore Saints →
            </Link>
          </div>
        )}
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.badge}>Catholic Religious Education</p>
            <h1>
              Bring the Catholic faith to <em>life — in class and at home.</em>
            </h1>
            <p className={styles.lede}>
              CatholicProjects is a free resource hub for catechists, parish religious-education programs, Catholic educators, and families — with worksheets, pop-ups, mini-books, and stand-up Saints ready to print and teach.
            </p>
            <div className={styles.heroActions}>
              <Link href="/resources" className={styles.primaryBtn}>
                Explore Free Activities <span aria-hidden="true">→</span>
              </Link>
              <Link href="/catholic-saint-stories/support" className={styles.secondaryBtn}>
                Support the Mission
              </Link>
            </div>
            <ul className={styles.trust}>
              <li>Free to access</li>
              <li>Ready to print</li>
              <li>Faithful Catholic content</li>
            </ul>
          </div>

          <aside className={styles.showcase} aria-label="Featured printables">
            <div className={styles.showcaseTop}>
              <p>Featured Printables</p>
              <span>{active.badge}</span>
            </div>
            <div className={styles.showcaseStage}>
              <PrintablePreview id={active.id} />
              <div className={styles.showcaseMeta}>
                <p className={styles.showcaseKicker}>{active.kicker}</p>
                <h2>{active.title}</h2>
                <p>{active.copy}</p>
                <Link href="/resources" className={styles.soonBtn}>Coming soon</Link>
              </div>
            </div>
            <div className={styles.tabs} role="tablist" aria-label="Printable types">
              {PRINTABLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === printable}
                  className={item.id === printable ? styles.tabOn : styles.tab}
                  onClick={() => setPrintable(item.id)}
                >
                  {item.tab}
                </button>
              ))}
            </div>
          </aside>
        </section>

        <section className={styles.topics} id="topics">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Browse by topic</p>
              <h2>Something for every lesson and season</h2>
              <p>Saints, sacraments, and the liturgical year — organized the way catechists plan.</p>
            </div>
            <Link href="/resources" className={styles.textLink}>View all topics →</Link>
          </div>
          <ul className={styles.topicGrid}>
            {TOPICS.map((topic) => (
              <li key={topic.name}>
                <Link href={topic.href} className={styles.topicCard}>
                  <span className={styles.topicArt} style={{ background: topic.tint }}>
                    <TopicIcon name={topic.icon} />
                  </span>
                  <span className={styles.topicBody}>
                    <strong>{topic.name}</strong>
                    <span>{topic.desc}</span>
                    <em>Explore →</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.steps} aria-label="How it works">
          <article>
            <span>01</span>
            <h3>Find</h3>
            <p>Search by the topic, Bible story, Saint, feast day, sacrament, or prayer you’re teaching.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Print</h3>
            <p>Download a ready-to-print printable — no prep or design work needed.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Teach</h3>
            <p>Bring it straight into your parish program, classroom, or home.</p>
          </article>
        </section>

        <aside className={styles.callout}>
          <strong>Faithful content. Practical resources.</strong>
          <p>Every resource starts from researched Catholic content, so catechists spend less time building materials from scratch and more time teaching the Faith.</p>
        </aside>

        <section className={styles.projects} id="projects">
          <p className={styles.eyebrow}>What we’re building</p>
          <h2>
            The projects we’re <em>working on.</em>
          </h2>
          <p className={styles.projectsLede}>
            We’re focused on Catholic projects that serve real needs — supporting parishes with better religious education resources and using modern media to bring the stories of the saints to more people.
          </p>

          <div className={styles.projectGrid}>
            <article className={styles.projectCard}>
              <div className={styles.projectVisualLight}>
                <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} className={styles.projectLogo} />
              </div>
              <div className={styles.projectBody}>
                <p className={styles.projectKicker}>Religious Education</p>
                <h3>CatholicProjects.org</h3>
                <p className={styles.projectTag}>Better Catholic resources. Accessible to every parish.</p>
                <p>Free, high-quality worksheets, lessons, activities, and teaching resources built to support religious education in parishes around the world.</p>
                <p className={styles.projectMeta}>Built for parishes · Always free</p>
                <Link href="/resources" className={styles.primaryBtn}>
                  Explore the hub <span aria-hidden="true">→</span>
                </Link>
                <Link href="/resources" className={styles.learnMore}>Learn more →</Link>
              </div>
            </article>

            <article className={`${styles.projectCard} ${styles.projectCardDark}`}>
              <div className={styles.projectVisualDark}>
                <p className={styles.darkTitle}>Catholic Saint Stories</p>
                <p className={styles.darkSub}>by CatholicProjects.org</p>
              </div>
              <div className={styles.projectBody}>
                <p className={styles.projectKicker}>Catholic Evangelization</p>
                <h3>CatholicSaintStories</h3>
                <p className={styles.handle}>@catholicsaintstories</p>
                <p className={styles.projectTag}>Bringing the lives of the saints into the feeds people already use.</p>
                <p>Short cinematic stories about the saints, their lives, their witness, and what they did for Christ — created to reach people across the platforms they use every day.</p>
                <p className={styles.projectMeta}>Tier 1 &amp; Tier 2 Catholic sources · English + Español</p>
                <div className={styles.darkActions}>
                  <Link href="/catholic-saint-stories/saints" className={styles.primaryBtn}>
                    Watch the stories <span aria-hidden="true">→</span>
                  </Link>
                  <div className={styles.socials}>
                    {(Object.keys(SOCIAL) as Array<keyof typeof SOCIAL>).map((key) => (
                      <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={key}>
                        <SocialIcon name={key} />
                      </a>
                    ))}
                  </div>
                </div>
                <Link href="/catholic-saint-stories/support" className={styles.supportLink}>
                  Support this work →
                </Link>
              </div>
            </article>
          </div>

          <aside className={styles.serviceNote}>
            <span aria-hidden="true">♡</span>
            <div>
              <strong>Built in service to Christ and His Church.</strong>
              <p>Our hope is simple: build useful Catholic projects that help people take a step closer to Christ and the life of their local parish.</p>
            </div>
          </aside>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} className={styles.logo} />
            <h2>Catholic projects built to help people grow closer to Christ.</h2>
            <p>Free resources for parishes, Catholic education, and evangelization — created to support the life of the Church and the people serving it.</p>
            <Link href="/resources" className={styles.textLink}>Explore CatholicProjects →</Link>
          </div>

          <div>
            <p className={styles.footerLabel}>Explore</p>
            <Link href="/resources">Religious Education</Link>
            <Link href="/catholic-saint-stories/saints">Saints</Link>
            <a href="#projects">About</a>
          </div>

          <div>
            <p className={styles.footerLabel}>Projects</p>
            <Link href="/">CatholicProjects.org</Link>
            <Link href="/catholic-saint-stories/saints">CatholicSaintStories</Link>
          </div>

          <div>
            <p className={styles.footerLabel}>Connect</p>
            <div className={styles.footerSocials}>
              {(Object.keys(SOCIAL) as Array<keyof typeof SOCIAL>).map((key) => (
                <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={key}>
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
          </div>
        </div>

        <div className={styles.footerBase}>
          <p>© {new Date().getFullYear()} CatholicProjects. All rights reserved.</p>
          <p>CatholicProjects is an independent Catholic project and does not claim parish, diocesan, or ecclesial endorsement unless specifically stated.</p>
        </div>
      </footer>
    </div>
  );
}
