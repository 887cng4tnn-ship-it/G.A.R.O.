import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Shield, Target,
  TrendingUp, Crosshair, Play, Instagram, Mail, MoveUpRight
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

const services = [
  { n: "01", icon: Target, title: "Individual development", text: "A plan built around the person in the crease. Clear priorities, focused work and measurable progress." },
  { n: "02", icon: TrendingUp, title: "Performance & feedback", text: "Thoughtful feedback, game review and practical steps that turn experience into improvement." },
  { n: "03", icon: Shield, title: "Career guidance", text: "Support with the next steps, opportunities and decisions throughout a goaltender’s journey." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="GARO home">
          <span className="brand-mark">G<span>.</span>A<span>.</span>R<span className="red">.</span>O<span className="red">.</span></span>
          <span className="brand-sub">GOALTENDER DEVELOPMENT</span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#pathway" onClick={closeMenu}>The pathway</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-grid" />
          <div className="hero-content">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>
              <span className="eyebrow-line" /> BUILT AROUND THE GOALTENDER
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .35 }}>
              MORE THAN<br />A POSITION<span className="red-dot">.</span>
            </motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75, duration: .8 }}>
              A personal approach to goaltender development.<br className="desktop-break" /> One journey. A clear direction. The right people beside you.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }}>
              <a className="button button-red" href="#approach">Discover GARO <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#services">Explore what we do <ArrowDown size={15} /></a>
            </motion.div>
          </div>
          <div className="hero-bottom">
            <span>GOALTENDER ADVANCEMENT<br />& REPRESENTATION ORGANIZATION</span>
            <span className="hero-index">01 <i /> 04</span>
          </div>
          <div className="hero-side-label">THE NEXT SAVE STARTS HERE</div>
        </section>

        <section className="intro section-pad" id="approach">
          <div className="section-kicker"><span>01</span> THE GARO APPROACH</div>
          <div className="intro-layout">
            <Reveal className="intro-heading">
              <h2>THE GAME IS<br />PERSONAL<span className="red-dot">.</span></h2>
            </Reveal>
            <Reveal className="intro-copy" delay={0.12}>
              <p className="large-copy">Every goaltender has a different story. Their development should reflect that.</p>
              <p className="body-copy">GARO is built on a simple belief: real progress comes from understanding the person behind the mask. We bring individual attention, honest feedback and a long-term view to every step of the journey.</p>
              <a href="#services" className="under-link">A different kind of support <ArrowUpRight size={16} /></a>
            </Reveal>
          </div>
          <div className="intro-stats">
            <div><strong>01</strong><span>PERSONAL<br />APPROACH</span></div>
            <div><strong>360°</strong><span>COMPLETE<br />PERSPECTIVE</span></div>
            <div><strong>∞</strong><span>ROOM TO<br />GROW</span></div>
          </div>
        </section>

        <section className="statement">
          <div className="statement-photo" />
          <div className="statement-overlay" />
          <Reveal className="statement-content">
            <span className="section-kicker light"><span>02</span> OUR PHILOSOPHY</span>
            <h2>NOT JUST<br />BETTER SAVES.<br /><em>BETTER</em> <span>FUTURES.</span></h2>
            <p>Development is not a single session. It is the work between the sessions, the conversations after the game and the decisions that shape what comes next.</p>
          </Reveal>
          <div className="statement-number">G / 02</div>
        </section>

        <section className="services section-pad" id="services">
          <div className="services-top">
            <div>
              <div className="section-kicker"><span>03</span> HOW WE HELP</div>
              <h2>THE DETAILS<br />MAKE THE <span>DIFFERENCE.</span></h2>
            </div>
            <p className="services-intro">A connected approach to the game, the athlete and the person. The exact support evolves around each goaltender.</p>
          </div>
          <div className="service-list">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Reveal className="service-row" key={service.n}>
                  <span className="service-number">{service.n}</span>
                  <div className="service-icon"><Icon size={25} strokeWidth={1.4} /></div>
                  <div className="service-text"><h3>{service.title}</h3><p>{service.text}</p></div>
                  <ArrowUpRight className="service-arrow" size={22} />
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="pathway" id="pathway">
          <div className="pathway-image" />
          <div className="pathway-content">
            <div className="section-kicker light"><span>04</span> THE LONG GAME</div>
            <h2>YOUR JOURNEY.<br /><span>YOUR</span> DIRECTION.</h2>
            <p>There is no universal roadmap for a goaltender. We help bring clarity to the next step — and stay close as the journey unfolds.</p>
            <a className="button button-outline" href="#contact">Start a conversation <ArrowUpRight size={17} /></a>
          </div>
          <div className="pathway-caption">PROGRESS IS BUILT OVER TIME — NOT OVERNIGHT.</div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker"><span>05</span> LET'S TALK</div>
          <div className="contact-layout">
            <Reveal><h2>EVERY JOURNEY<br />STARTS WITH A<br /><span>CONVERSATION.</span></h2></Reveal>
            <Reveal className="contact-side" delay={0.12}>
              <p className="large-copy">Have a question about goaltender development or what working with GARO could look like?</p>
              <p className="body-copy">Tell us a little about your goals. We’ll take it from there.</p>
              <a className="button button-red" href="mailto:hello@garo-goaltending.com">Contact GARO <ArrowUpRight size={17} /></a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">G<span>.</span>A<span>.</span>R<span className="red">.</span>O<span className="red">.</span></span>
          <span className="brand-sub">GOALTENDER DEVELOPMENT</span>
        </a>
        <span className="footer-note">PERSONAL DEVELOPMENT. PROFESSIONAL GUIDANCE.</span>
        <div className="footer-right"><span>© {new Date().getFullYear()} G.A.R.O.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}