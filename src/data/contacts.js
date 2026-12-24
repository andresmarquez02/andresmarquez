export const EMAIL = "andres03marquez@gmail.com";

export const CONTACTS = [
  {
    icon: "lar la-envelope",
    url: `mailto:${EMAIL}`,
    name: "contact_me",
  },
  {
    icon: "lab la-github",
    url: "https://github.com/andresmarquez02/",
    name: "Github",
  },
  {
    icon: "lab la-linkedin-in",
    url: "https://www.linkedin.com/in/andres-marquez-02/",
    name: "Linkedin",
  },
  {
    icon: "lab la-whatsapp",
    url: "https://wa.me/+584129298833",
    name: "Whatsapp",
  },
];

export const WHATSAPP_URL = "https://wa.me/+584129298833";

// n8n production webhook. It receives JSON: nombre, email, whatsapp, mensaje, website (bot trap).
export const FORM_WEBHOOK = "https://n8n.jose-hernandez.dev/webhook/contacto-web";
