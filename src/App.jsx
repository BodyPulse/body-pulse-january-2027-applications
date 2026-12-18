
import React, { useState } from "react";
import { supabase } from "./supabase";

const copy = {
  en: {
    eyebrow: "BODY PULSE STUDIOS · ALMADIES, DAKAR",
    title: "A STRONGER YOU STARTS HERE.",
    subtitle: "JANUARY 2027 APPLICATIONS ARE OPEN",
    intro: "A new year is a chance to feel stronger, move with confidence and make space for yourself.",
    detail: "Body Pulse is music-powered strength training in a welcoming, small-group setting. Apply to tell us what you're looking for and how you'd like to begin the year.",
    cta: "START YOUR APPLICATION",
    contactTitle: "FIRST, LET'S GET YOUR DETAILS",
    contactNote: "Enter your contact information to continue to the application.",
    name: "Full name",
    email: "Email address",
    phone: "Phone / WhatsApp",
    continue: "CONTINUE TO APPLICATION",
    appTitle: "TELL US A LITTLE ABOUT YOU",
    appNote: "This helps us understand your goals and find the best way to get you started.",
    interest: "What are you interested in?",
    group: "Group training",
    private: "Private training",
    both: "Both",
    goals: "What would you most like to work on in 2027?",
    goalsHint: "Strength, confidence, consistency, fitness, wellbeing…",
    experience: "Tell us about your fitness experience.",
    experienceHint: "A little or a lot — tell us what feels relevant.",
    availability: "Which days or times usually work for you?",
    availabilityHint: "For example: weekday mornings, evenings, Saturdays…",
    why: "What made you interested in Body Pulse?",
    whyHint: "Anything you'd like us to know…",
    submit: "SUBMIT MY APPLICATION",
    back: "Back",
    successTitle: "THANK YOU FOR APPLYING.",
    success: "We've received your interest in Body Pulse for January 2027. We'll be in touch using the contact details you provided.",
    required: "Please complete the required fields.",
    error: "We couldn't submit your application just now. Please try again in a moment.",
    setup: "The database connection still needs to be configured.",
    footer: "Strength. Confidence. Progress."
  },
  fr: {
    eyebrow: "BODY PULSE STUDIOS · ALMADIES, DAKAR",
    title: "UNE VERSION PLUS FORTE DE TOI COMMENCE ICI.",
    subtitle: "LES CANDIDATURES DE JANVIER 2027 SONT OUVERTES",
    intro: "Une nouvelle année est l'occasion de te sentir plus forte, de gagner en confiance et de prendre du temps pour toi.",
    detail: "Body Pulse propose des entraînements de renforcement musculaire en musique, dans une ambiance accueillante et en petits groupes. Candidate pour nous parler de tes objectifs.",
    cta: "COMMENCER MA CANDIDATURE",
    contactTitle: "COMMENÇONS PAR TES COORDONNÉES",
    contactNote: "Indique tes coordonnées pour accéder au formulaire de candidature.",
    name: "Nom complet",
    email: "Adresse e-mail",
    phone: "Téléphone / WhatsApp",
    continue: "ACCÉDER AU FORMULAIRE",
    appTitle: "PARLE-NOUS UN PEU DE TOI",
    appNote: "Ces informations nous aideront à comprendre tes objectifs et à t'orienter.",
    interest: "Quel type d'entraînement t'intéresse ?",
    group: "Cours en groupe",
    private: "Séances privées",
    both: "Les deux",
    goals: "Sur quoi aimerais-tu travailler en 2027 ?",
    goalsHint: "Force, confiance, régularité, forme, bien-être…",
    experience: "Parle-nous de ton expérience sportive.",
    experienceHint: "Débutante ou habituée, partage ce qui te semble utile.",
    availability: "Quels jours ou horaires te conviennent ?",
    availabilityHint: "Exemple : matins en semaine, soirs, samedis…",
    why: "Qu'est-ce qui t'a donné envie de découvrir Body Pulse ?",
    whyHint: "Tout ce que tu aimerais nous partager…",
    submit: "ENVOYER MA CANDIDATURE",
    back: "Retour",
    successTitle: "MERCI POUR TA CANDIDATURE.",
    success: "Nous avons bien reçu ton intérêt pour Body Pulse en janvier 2027. Nous te contacterons avec les coordonnées indiquées.",
    required: "Merci de remplir les champs obligatoires.",
    error: "Nous n'avons pas pu envoyer ta candidature. Réessaie dans un instant.",
    setup: "La connexion à la base de données doit encore être configurée.",
    footer: "Force. Confiance. Progression."
  }
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState({
    full_name: "",
    email: "",
    phone: ""
  });
  const [answers, setAnswers] = useState({
    training_interest: "",
    goals: "",
    experience: "",
    availability: "",
    why_body_pulse: ""
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const t = copy[lang];

  function updateContact(e) {
    setContact({ ...contact, [e.target.name]: e.target.value });
  }

  function updateAnswers(e) {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  }

  function goToStep(nextStep) {
    setMessage("");
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function continueToApplication(e) {
    e.preventDefault();
    goToStep(2);
  }

  async function submitApplication(e) {
    e.preventDefault();

    if (
      !contact.full_name.trim() ||
      !contact.email.trim() ||
      !contact.phone.trim() ||
      !answers.training_interest ||
      !answers.goals.trim() ||
      !answers.availability.trim()
    ) {
      setMessage(t.required);
      return;
    }

    if (!supabase) {
      setMessage(t.setup);
      return;
    }

    setStatus("sending");
    setMessage("");

    const { error } = await supabase
      .from("january_2027_applications")
      .insert({
        ...contact,
        ...answers,
        language: lang,
        status: "pending"
      });

    if (error) {
      console.error("Application submission error:", error);
      setStatus("idle");
      setMessage(t.error);
      return;
    }

    setStatus("success");
    goToStep(3);
  }

  return (
    <main className="page-shell">
      <nav className="topbar">
        <div className="wordmark" aria-label="Body Pulse">
          <span>B</span>ody<span>P</span>ulse
        </div>

        <div className="lang-switch" aria-label="Language">
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
            type="button"
          >
            EN
          </button>
          <span>/</span>
          <button
            className={lang === "fr" ? "active" : ""}
            onClick={() => setLang("fr")}
            type="button"
          >
            FR
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>

          {step === 0 && (
            <>
              <h1>{t.title}</h1>
              <p className="hero-subtitle">{t.subtitle}</p>
              <p className="intro">{t.intro}</p>
              <p className="detail">{t.detail}</p>

              <button
                className="primary"
                type="button"
                onClick={() => goToStep(1)}
              >
                {t.cta}<span>↗</span>
              </button>
            </>
          )}

          {step === 1 && (
            <div className="form-panel">
              <p className="step-label">01 / 02</p>
              <h1>{t.contactTitle}</h1>
              <p className="form-intro">{t.contactNote}</p>

              <form onSubmit={continueToApplication}>
                <label>
                  {t.name}
                  <input
                    name="full_name"
                    autoComplete="name"
                    value={contact.full_name}
                    onChange={updateContact}
                    required
                  />
                </label>

                <label>
                  {t.email}
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={contact.email}
                    onChange={updateContact}
                    required
                  />
                </label>

                <label>
                  {t.phone}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={contact.phone}
                    onChange={updateContact}
                    required
                  />
                </label>

                <button className="primary" type="submit">
                  {t.continue}<span>↗</span>
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="form-panel">
              <p className="step-label">02 / 02</p>
              <h1>{t.appTitle}</h1>
              <p className="form-intro">{t.appNote}</p>

              <form onSubmit={submitApplication}>
                <fieldset>
                  <legend>{t.interest}</legend>

                  <label className="choice">
                    <input
                      type="radio"
                      name="training_interest"
                      value="group"
                      checked={answers.training_interest === "group"}
                      onChange={updateAnswers}
                      required
                    />
                    {t.group}
                  </label>

                  <label className="choice">
                    <input
                      type="radio"
                      name="training_interest"
                      value="private"
                      checked={answers.training_interest === "private"}
                      onChange={updateAnswers}
                    />
                    {t.private}
                  </label>

                  <label className="choice">
                    <input
                      type="radio"
                      name="training_interest"
                      value="both"
                      checked={answers.training_interest === "both"}
                      onChange={updateAnswers}
                    />
                    {t.both}
                  </label>
                </fieldset>

                <label>
                  {t.goals}
                  <textarea
                    name="goals"
                    value={answers.goals}
                    onChange={updateAnswers}
                    placeholder={t.goalsHint}
                    required
                  />
                </label>

                <label>
                  {t.experience}
                  <textarea
                    name="experience"
                    value={answers.experience}
                    onChange={updateAnswers}
                    placeholder={t.experienceHint}
                  />
                </label>

                <label>
                  {t.availability}
                  <textarea
                    name="availability"
                    value={answers.availability}
                    onChange={updateAnswers}
                    placeholder={t.availabilityHint}
                    required
                  />
                </label>

                <label>
                  {t.why}
                  <textarea
                    name="why_body_pulse"
                    value={answers.why_body_pulse}
                    onChange={updateAnswers}
                    placeholder={t.whyHint}
                  />
                </label>

                {message && (
                  <p className="message" role="alert">{message}</p>
                )}

                <div className="button-row">
                  <button
                    className="secondary"
                    type="button"
                    onClick={() => goToStep(1)}
                  >
                    {t.back}
                  </button>

                  <button
                    className="primary"
                    type="submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "…" : t.submit}
                    <span>↗</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="form-panel">
              <p className="step-label">BODY PULSE · JANUARY 2027</p>
              <h1>{t.successTitle}</h1>
              <p className="intro">{t.success}</p>
            </div>
          )}
        </div>

        <aside className="hero-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-center">
            <span className="art-b">B</span>
            <span className="art-p">P</span>
          </div>
          <p className="art-caption">
            STRENGTH<br />IN MOTION
          </p>
          <div className="art-line"></div>
        </aside>
      </section>

      <footer>
        <span>BODY PULSE STUDIOS</span>
        <span>{t.footer}</span>
        <span>ALMADIES · DAKAR</span>
      </footer>
    </main>
  );
}
