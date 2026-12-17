import { trackLead } from "../../lib/analytics";
import React, { useState, useEffect } from "react";
import "./footer.css";

import { FaLinkedinIn, FaGithub, FaFacebookF } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { IoLogoTwitter } from "react-icons/io";
import LikeButton from "../like/LikeButton";
import Reveal from "../animations/Reveal";
import { Stagger, StaggerItem } from "../animations/Stagger";

const FOOTER_TRANSLATIONS = {
  en: {
    links: [
      "Home",
      "About",
      "Experience",
      "Services",
      "Portfolio",
      "Testimonials",
      "Contact",
    ],
    subscribeTitle: "Subscribe to newsletter",
    placeholder: "your@email.com",
    btnIdle: "Subscribe",
    btnLoading: "Sending...",
    copyright: "All rights reserved.",
    cookieSettings: "Cookie settings",
    invalidEmail: "Please enter valid email",
    successMsg: "Check your inbox to confirm",
    failMsg: "Subscription failed",
    rateMsg: "Too many attempts. Please wait.",
    serverErr: "Server error",
  },
  lt: {
    links: [
      "Pradžia",
      "Apie mane",
      "Patirtis",
      "Paslaugos",
      "Portfelis",
      "Atsiliepimai",
      "Kontaktai",
    ],
    subscribeTitle: "Prenumeruoti naujienlaiškį",
    placeholder: "jusu@pastas.lt",
    btnIdle: "Prenumeruoti",
    btnLoading: "Siunčiama...",
    copyright: "Visos teisės saugomos.",
    cookieSettings: "Slapukų nustatymai",
    invalidEmail: "Įveskite teisingą el. paštą",
    successMsg: "Patikrinkite paštą ir patvirtinkite",
    failMsg: "Nepavyko užsiprenumeruoti",
    rateMsg: "Per daug bandymų. Palaukite.",
    serverErr: "Serverio klaida",
  },
  de: {
    links: [
      "Startseite",
      "Über mich",
      "Erfahrung",
      "Dienstleistungen",
      "Portfolio",
      "Referenzen",
      "Kontakt",
    ],
    subscribeTitle: "Newsletter abonnieren",
    placeholder: "ihre@email.de",
    btnIdle: "Abonnieren",
    btnLoading: "Senden...",
    copyright: "Alle Rechte vorbehalten.",
    cookieSettings: "Cookie-Einstellungen",
    invalidEmail: "Bitte gültige E-Mail eingeben",
    successMsg: "Bitte im Postfach bestätigen",
    failMsg: "Abonnement fehlgeschlagen",
    rateMsg: "Zu viele Versuche. Bitte warten.",
    serverErr: "Serverfehler",
  },
  fr: {
    links: [
      "Accueil",
      "À propos",
      "Expérience",
      "Services",
      "Portfolio",
      "Témoignages",
      "Contact",
    ],
    subscribeTitle: "S'abonner à la newsletter",
    placeholder: "votre@email.fr",
    btnIdle: "S'abonner",
    btnLoading: "Envoi...",
    copyright: "Tous droits réservés.",
    cookieSettings: "Paramètres des cookies",
    invalidEmail: "Veuillez entrer un email valide",
    successMsg: "Vérifiez votre boîte mail pour confirmer",
    failMsg: "Échec de l'abonnement",
    rateMsg: "Trop de tentatives. Veuillez patienter.",
    serverErr: "Erreur serveur",
  },
  it: {
    links: [
      "Home",
      "Chi sono",
      "Esperienza",
      "Servizi",
      "Portfolio",
      "Testimonianze",
      "Contatto",
    ],
    subscribeTitle: "Iscriviti alla newsletter",
    placeholder: "tua@email.it",
    btnIdle: "Iscriviti",
    btnLoading: "Invio...",
    copyright: "Tutti i diritti riservati.",
    cookieSettings: "Impostazioni cookie",
    invalidEmail: "Inserisci un'email valida",
    successMsg: "Controlla la tua email per confermare",
    failMsg: "Iscrizione fallita",
    rateMsg: "Troppi tentativi. Attendi.",
    serverErr: "Errore del server",
  },
  es: {
    links: [
      "Inicio",
      "Sobre mí",
      "Experiencia",
      "Servicios",
      "Portafolio",
      "Testimonios",
      "Contacto",
    ],
    subscribeTitle: "Suscribirse al boletín",
    placeholder: "tu@email.com",
    btnIdle: "Suscribirse",
    btnLoading: "Enviando...",
    copyright: "Todos los derechos reservados.",
    cookieSettings: "Configuración de cookies",
    invalidEmail: "Por favor ingresa un email válido",
    successMsg: "Revisa tu correo para confirmar",
    failMsg: "Fallo en la suscripción",
    rateMsg: "Demasiados intentos. Espera.",
    serverErr: "Error del servidor",
  },
  uk: {
    links: [
      "Головна",
      "Про мене",
      "Досвід",
      "Послуги",
      "Портфоліо",
      "Відгуки",
      "Контакт",
    ],
    subscribeTitle: "Підписатися на розсилку",
    placeholder: "ваш@email.com",
    btnIdle: "Підписатися",
    btnLoading: "Надсилання...",
    copyright: "Всі права захищені.",
    cookieSettings: "Налаштування cookie",
    invalidEmail: "Введіть правильний email",
    successMsg: "Перевірте пошту для підтвердження",
    failMsg: "Помилка підписки",
    rateMsg: "Забагато спроб. Зачекайте.",
    serverErr: "Помилка сервера",
  },
  zh: {
    links: ["首页", "关于", "经验", "服务", "作品集", "推荐", "联系"],
    subscribeTitle: "订阅新闻通讯",
    placeholder: "您的@邮箱.com",
    btnIdle: "订阅",
    btnLoading: "发送中...",
    copyright: "版权所有。",
    cookieSettings: "Cookie 设置",
    invalidEmail: "请输入有效的电子邮件",
    successMsg: "请查收邮件以确认订阅",
    failMsg: "订阅失败",
    rateMsg: "尝试次数过多，请稍候。",
    serverErr: "服务器错误",
  },
  ru: {
    links: [
      "Главная",
      "Обо мне",
      "Опыт",
      "Услуги",
      "Портфолио",
      "Отзывы",
      "Контакт",
    ],
    subscribeTitle: "Подписаться на рассылку",
    placeholder: "ваш@email.com",
    btnIdle: "Подписаться",
    btnLoading: "Отправка...",
    copyright: "Все права защищены.",
    cookieSettings: "Настройки cookie",
    invalidEmail: "Введите корректный email",
    successMsg: "Проверьте почту для подтверждения",
    failMsg: "Ошибка подписки",
    rateMsg: "Слишком много попыток. Подождите.",
    serverErr: "Ошибка сервера",
  },
};

const linkIds = [
  "#header",
  "#about",
  "#experience",
  "#services",
  "#portfolio",
  "#testimonials",
  "#contact",
];

const getLang = () => {
  try {
    return localStorage.getItem("portfolioLang") || "en";
  } catch {
    return "en";
  }
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const handler = () => setLang(getLang());
    handler();
    window.addEventListener("langchange", handler);
    return () => window.removeEventListener("langchange", handler);
  }, []);

  const t = FOOTER_TRANSLATIONS[lang] || FOOTER_TRANSLATIONS["en"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setMessage(t.invalidEmail);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        trackLead(email, "newsletter");
        setMessage(data.message || t.successMsg);
        setEmail("");
      } else {
        setMessage(
          res.status === 429
            ? t.rateMsg
            : res.status === 400
              ? t.invalidEmail
              : t.failMsg,
        );
      }
    } catch {
      setMessage(t.serverErr);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer">
      <Reveal y={10}>
        <a href="#header" className="footer__logo">
          MANTAS POČIUIPA
        </a>
      </Reveal>

      {/* NAVIGATION su Stagger – key={i} užtikrina kad animacija nevyktų iš naujo */}
      <Stagger>
        <ul className="permalinks">
          <li>
            <a href="/blog">Blog</a>
          </li>

          {t.links.map((name, i) => (
            <li key={i}>
              <a href={linkIds[i]}>{name}</a>
            </li>
          ))}
        </ul>
      </Stagger>

      <Reveal y={12} delay={0.1}>
        <div className="footer__socials">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
          >
            <IoLogoTwitter />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FiInstagram />
          </a>
        </div>
      </Reveal>

      <Reveal y={10} delay={0.15}>
        <div className="footer__subscribe">
          <p className="footer__subscribe-title">{t.subscribeTitle}</p>
          <form className="footer__subscribe-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={t.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? t.btnLoading : t.btnIdle}
            </button>
          </form>
          {message && <p className="form-message">{message}</p>}
        </div>
      </Reveal>
      <LikeButton />
      <Reveal y={8} delay={0.2}>
        <div className="footer__copyright">
          <small>
            © {new Date().getFullYear()} Mantas Počiuipa. {t.copyright}
          </small>
          <button
            type="button"
            className="footer__cookie-link"
            onClick={() =>
              window.dispatchEvent(new Event("opencookiesettings"))
            }
            style={{
              background: "none",
              border: "none",
              padding: 0,
              marginTop: "0.4rem",
              color: "inherit",
              textDecoration: "underline",
              cursor: "pointer",
              font: "inherit",
              opacity: 0.8,
            }}
          >
            {t.cookieSettings}
          </button>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
