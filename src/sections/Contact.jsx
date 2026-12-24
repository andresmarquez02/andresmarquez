import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Split from "../components/Split";
import Arrow from "../components/Arrow";
import ContactForm from "../components/ContactForm";
import { EMAIL, WHATSAPP_URL } from "../data/contacts";

export default function Contact() {
  const { t } = useTranslation();
  const rootRef = useRef(null);

  // The form grows while typing and shrinks once sent; the pinned sections below must follow.
  useEffect(() => {
    let timer;
    let height = rootRef.current.offsetHeight;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.target.offsetHeight === height) return;
      height = entry.target.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(rootRef.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={rootRef} id="contact" className="hcta" aria-labelledby="cta-title">
      <div className="hcta-intro">
        <h2 id="cta-title" className="hcta-h" data-split>
          <span><Split text={t("cta_h_1")} /></span>
          <span><Split text={t("cta_h_2")} /></span>
          <span className="hx-accent"><Split text={t("cta_h_accent")} /></span>
        </h2>
        <p data-rise>{t("contact_lead")}</p>
        <div className="hcta-links" data-rise>
          <a className="hx-arrow-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {t("cta_wa")}
            <Arrow />
          </a>
          <a className="hcta-tel" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <div data-rise>
        <ContactForm />
      </div>
    </section>
  );
}
