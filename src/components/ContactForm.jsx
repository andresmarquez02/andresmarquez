import { useEffect, useRef } from "react";
import { useForm } from "@formspree/react";
import { useTranslation } from "react-i18next";
import { FORMSPREE_ID } from "../data/contacts";

export default function ContactForm() {
  const { t } = useTranslation();
  const [state, submit] = useForm(FORMSPREE_ID);
  const sentRef = useRef(null);
  const inFlight = useRef(false); // state updates too late to stop a fast double click

  // The form is replaced by the confirmation, so focus has to move with it.
  useEffect(() => {
    if (state.succeeded) sentRef.current?.focus();
  }, [state.succeeded]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      await submit(event);
    } finally {
      inFlight.current = false;
    }
  };

  let error = null;
  if (state.errors && !state.submitting) {
    error = state.errors.getFieldErrors("email").length ? "form_error_email" : "form_error";
  }

  if (state.succeeded) {
    return (
      <div ref={sentRef} className="cform-sent" tabIndex={-1} role="status">
        <h3>{t("form_sent_title")}</h3>
        <p>{t("form_sent_text")}</p>
      </div>
    );
  }

  return (
    <form className="cform" action={`https://formspree.io/f/${FORMSPREE_ID}`} method="POST" onSubmit={onSubmit} aria-label={t("form_label")}>
      <input type="hidden" name="_subject" value={t("form_subject")} />
      {/* Formspree drops any submission that fills this in; people never see it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden hidden />

      <label className="cform-field">
        <span>{t("form_name")}</span>
        <input type="text" name="nombre" autoComplete="name" maxLength={100} required />
      </label>
      <label className="cform-field">
        <span>{t("form_email")}</span>
        <input type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="cform-field cform-wide">
        <span>{t("form_phone")} <em>{t("form_optional")}</em></span>
        <input type="tel" name="whatsapp" autoComplete="tel" maxLength={40} />
      </label>
      <label className="cform-field cform-wide">
        <span>{t("form_message")}</span>
        <textarea name="mensaje" rows={4} maxLength={3000} placeholder={t("form_message_hint")} required />
      </label>

      <div className="cform-wide cform-foot">
        <button type="submit" className="cform-btn" aria-disabled={state.submitting}>
          {t(state.submitting ? "form_sending" : "form_send")}
        </button>
        <p className="cform-error" role="alert">{error && t(error)}</p>
      </div>
    </form>
  );
}
