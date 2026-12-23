import { useTranslation } from "react-i18next";

export default function CookieNotice({ onChoose }) {
  const { t } = useTranslation();

  return (
    <section className="cookie-notice" aria-label={t("cookies_title")}>
      <p>{t("cookies_text")}</p>
      <div className="cookie-actions">
        <button type="button" onClick={() => onChoose("denied")}>{t("cookies_reject")}</button>
        <button type="button" onClick={() => onChoose("granted")}>{t("cookies_accept")}</button>
      </div>
    </section>
  );
}
