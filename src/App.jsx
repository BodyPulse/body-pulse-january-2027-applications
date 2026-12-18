import React, { useEffect, useState } from "react";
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
    name: "Full name", email: "Email address", phone: "Phone / WhatsApp",
    continue: "CONTINUE TO APPLICATION",
    appTitle: "YOU ARE WORTH THE INVESTMENT.",
    appNote: "We want to get to know you. Nothing is more important to us.",
    q1: "1. What do you genuinely enjoy doing? What makes you happy outside of work and responsibilities?",
    q2: "2. When life gets stressful or overwhelming, what do you usually do to decompress, reset or take care of yourself?",
    q3: "3. How would you describe your relationship with exercise and taking care of yourself right now?",
    q4: "4. What do you love most about your body?",
    q5: "5. What would you most like to change, improve or feel more confident about in your body?",
    q6: "6. What are your main fitness goals for 2027? Select all that apply.",
    goalOptions: ["Sculpt & tone", "Build strength", "Improve core strength", "Define my waist", "Tone my arms", "Tone my legs", "Lift & strengthen my glutes", "Improve posture", "Improve mobility & flexibility", "Recover from a previous injury", "Build consistency with exercise", "Improve overall fitness and endurance", "Other"],
    other: "If other, please tell us",
    q7: "7. What does your current workout routine look like?",
    routineOptions: ["I don't currently exercise.", "1–2 times per week.", "3–4 times per week.", "5+ times per week.", "My routine is inconsistent."],
    q8: "8. What has made it difficult for you to stay consistent with exercise in the past?",
    barrierOptions: ["Lack of time", "Lack of motivation", "Work or family responsibilities", "Not knowing what to do", "Not seeing the results I wanted", "Not having accountability", "I haven't found a workout I genuinely enjoy.", "Other"],
    q9: "9. When was the last time you genuinely made yourself and your wellbeing a priority?",
    q10: "10. What would change in your life if you felt stronger, healthier, more confident and more consistent?",
    q11: "11. Are you ready to make your health and fitness a priority in 2027?",
    commitmentOptions: ["Yes, I'm ready to commit.", "Yes, but I need structure and accountability.", "I want to, but I need help finding consistency.", "I'm still figuring things out."],
    q12: "12. Which training experience interests you?",
    group: "Group training", private: "Private training", both: "Both",
    q13: "13. What days and times are you generally available?",
    q13Hint: "For example: weekday mornings, evenings, Saturdays…",
    submit: "SUBMIT MY APPLICATION", back: "Back",
    successTitle: "THANK YOU FOR APPLYING.",
    success: "We've received your application for January 2027. We'll be in touch using the contact details you provided.",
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
    name: "Nom complet", email: "Adresse e-mail", phone: "Téléphone / WhatsApp",
    continue: "ACCÉDER AU FORMULAIRE",
    appTitle: "TU MÉRITES CET INVESTISSEMENT.",
    appNote: "Nous voulons apprendre à te connaître. Rien n'est plus important pour nous.",
    q1: "1. Qu'aimes-tu vraiment faire ? Qu'est-ce qui te rend heureuse en dehors du travail et des responsabilités ?",
    q2: "2. Lorsque la vie devient stressante ou pesante, que fais-tu généralement pour décompresser, te recentrer ou prendre soin de toi ?",
    q3: "3. Comment décrirais-tu actuellement ta relation avec l'exercice et le fait de prendre soin de toi ?",
    q4: "4. Qu'aimes-tu le plus dans ton corps ?",
    q5: "5. Qu'aimerais-tu le plus changer, améliorer ou vivre avec davantage de confiance dans ton corps ?",
    q6: "6. Quels sont tes principaux objectifs forme pour 2027 ? Plusieurs choix possibles.",
    goalOptions: ["Affiner et tonifier", "Développer ma force", "Renforcer ma sangle abdominale", "Affiner ma taille", "Tonifier mes bras", "Tonifier mes jambes", "Rehausser et renforcer mes fessiers", "Améliorer ma posture", "Améliorer ma mobilité et ma souplesse", "Reprendre après une ancienne blessure", "Être plus régulière dans mes entraînements", "Améliorer ma condition physique et mon endurance", "Autre"],
    other: "Si autre, précise",
    q7: "7. À quoi ressemble actuellement ta routine sportive ?",
    routineOptions: ["Je ne fais pas de sport actuellement.", "1 à 2 fois par semaine.", "3 à 4 fois par semaine.", "5 fois ou plus par semaine.", "Ma routine est irrégulière."],
    q8: "8. Qu'est-ce qui t'a empêchée de rester régulière dans tes entraînements par le passé ?",
    barrierOptions: ["Manque de temps", "Manque de motivation", "Responsabilités professionnelles ou familiales", "Ne pas savoir quoi faire", "Ne pas obtenir les résultats souhaités", "Manque de suivi et de responsabilisation", "Je n'ai pas encore trouvé un entraînement qui me plaît vraiment.", "Autre"],
    q9: "9. Quand as-tu réellement fait de toi et de ton bien-être une priorité pour la dernière fois ?",
    q10: "10. Qu'est-ce qui changerait dans ta vie si tu te sentais plus forte, en meilleure santé, plus confiante et plus régulière ?",
    q11: "11. Es-tu prête à faire de ta santé et de ta forme une priorité en 2027 ?",
    commitmentOptions: ["Oui, je suis prête à m'engager.", "Oui, mais j'ai besoin d'un cadre et d'un suivi.", "Je le souhaite, mais j'ai besoin d'aide pour être régulière.", "Je réfléchis encore."],
    q12: "12. Quel type d'entraînement t'intéresse ?",
    group: "Cours en groupe", private: "Séances privées", both: "Les deux",
    q13: "13. Quels jours et horaires sont généralement disponibles pour toi ?",
    q13Hint: "Exemple : matins en semaine, soirs, samedis…",
    submit: "ENVOYER MA CANDIDATURE", back: "Retour",
    successTitle: "MERCI POUR TA CANDIDATURE.",
    success: "Nous avons bien reçu ta candidature pour janvier 2027. Nous te contacterons avec les coordonnées indiquées.",
    required: "Merci de remplir les champs obligatoires.",
    error: "Nous n'avons pas pu envoyer ta candidature. Réessaie dans un instant.",
    setup: "La connexion à la base de données doit encore être configurée.",
    footer: "Force. Confiance. Progression."
  }
};

const initialAnswers = {
  enjoyment: "", stress_reset: "", exercise_relationship: "",
  body_appreciation: "", body_goals: "", fitness_goals: [],
  fitness_goals_other: "", current_routine: "", consistency_barriers: [],
  consistency_barriers_other: "", wellbeing_priority: "", desired_change: "",
  commitment: "", training_interest: "", availability: ""
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState({ full_name: "", email: "", phone: "" });
  const [answers, setAnswers] = useState(initialAnswers);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const t = copy[lang];

  if (window.location.pathname.replace(/\/$/, "") === "/admin") {
    return <AdminDashboard />;
  }

  function updateContact(e) {
    setContact({ ...contact, [e.target.name]: e.target.value });
  }
  function updateAnswer(e) {
    const { name, value } = e.target;
    setAnswers((current) => ({ ...current, [name]: value }));
  }
  function toggleListAnswer(name, value) {
    setAnswers((current) => ({
      ...current,
      [name]: current[name].includes(value)
        ? current[name].filter((item) => item !== value)
        : [...current[name], value]
    }));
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
    const required = [
      contact.full_name.trim(), contact.email.trim(), contact.phone.trim(),
      answers.enjoyment.trim(), answers.stress_reset.trim(),
      answers.exercise_relationship.trim(), answers.body_appreciation.trim(),
      answers.body_goals.trim(), answers.fitness_goals.length,
      answers.current_routine, answers.consistency_barriers.length,
      answers.wellbeing_priority.trim(), answers.desired_change.trim(),
      answers.commitment, answers.training_interest, answers.availability.trim()
    ];
    if (required.some((value) => !value)) {
      setMessage(t.required);
      return;
    }
    if (!supabase) {
      setMessage(t.setup);
      return;
    }

    setStatus("sending");
    setMessage("");

    const goalsText = [...answers.fitness_goals, answers.fitness_goals_other].filter(Boolean).join(", ");
    const barriersText = [...answers.consistency_barriers, answers.consistency_barriers_other].filter(Boolean).join(", ");
    const legacyExperience = [
      `Relationship with exercise: ${answers.exercise_relationship}`,
      `Current routine: ${answers.current_routine}`,
      `Consistency barriers: ${barriersText}`,
      `Wellbeing priority: ${answers.wellbeing_priority}`,
      `Commitment: ${answers.commitment}`
    ].join("\n");
    const legacyWhy = [
      `Enjoyment: ${answers.enjoyment}`,
      `Stress reset: ${answers.stress_reset}`,
      `What I love about my body: ${answers.body_appreciation}`,
      `What I would like to improve: ${answers.body_goals}`,
      `Desired life change: ${answers.desired_change}`
    ].join("\n");

    try {
      const { error } = await supabase.from("january_2027_applications").insert({
        ...contact,
        training_interest: answers.training_interest,
        goals: goalsText,
        experience: legacyExperience,
        availability: answers.availability,
        why_body_pulse: legacyWhy,
        answers,
        language: lang,
        status: "pending"
      });
      if (error) throw error;

      // Send notification emails through the Cloudflare Worker.
      // Email delivery failure must not undo a successfully saved application.
      try {
        const emailResponse = await fetch("/api/notify-application", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contact,
            answers,
            language: lang
          })
        });
        if (!emailResponse.ok) {
          const emailError = await emailResponse.text();
          console.error("Application email notification failed:", emailError);
        }
      } catch (emailError) {
        console.error("Application email notification failed:", emailError);
      }

      setStatus("success");
      goToStep(3);
    } catch (error) {
      console.error("Application submission error:", error);
      setStatus("idle");
      setMessage(t.error);
    }
  }

  return (
    <main className="page-shell">
      <nav className="topbar">
        <div className="wordmark" aria-label="Body Pulse"><span>B</span>ody<span>P</span>ulse</div>
        <div className="lang-switch" aria-label="Language">
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")} type="button">EN</button>
          <span>/</span>
          <button className={lang === "fr" ? "active" : ""} onClick={() => setLang("fr")} type="button">FR</button>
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
              <button className="primary" type="button" onClick={() => goToStep(1)}>{t.cta}<span>↗</span></button>
            </>
          )}

          {step === 1 && (
            <div className="form-panel">
              <p className="step-label">01 / 02</p>
              <h1>{t.contactTitle}</h1>
              <p className="form-intro">{t.contactNote}</p>
              <form onSubmit={continueToApplication}>
                <label>{t.name}<input name="full_name" autoComplete="name" value={contact.full_name} onChange={updateContact} required /></label>
                <label>{t.email}<input name="email" type="email" autoComplete="email" value={contact.email} onChange={updateContact} required /></label>
                <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" value={contact.phone} onChange={updateContact} required /></label>
                <button className="primary" type="submit">{t.continue}<span>↗</span></button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="form-panel">
              <p className="step-label">02 / 02</p>
              <h1>{t.appTitle}</h1>
              <p className="form-intro">{t.appNote}</p>
              <form onSubmit={submitApplication}>
                <label>{t.q1}<textarea name="enjoyment" value={answers.enjoyment} onChange={updateAnswer} required /></label>
                <label>{t.q2}<textarea name="stress_reset" value={answers.stress_reset} onChange={updateAnswer} required /></label>
                <label>{t.q3}<textarea name="exercise_relationship" value={answers.exercise_relationship} onChange={updateAnswer} required /></label>
                <label>{t.q4}<textarea name="body_appreciation" value={answers.body_appreciation} onChange={updateAnswer} required /></label>
                <label>{t.q5}<textarea name="body_goals" value={answers.body_goals} onChange={updateAnswer} required /></label>

                <fieldset>
                  <legend>{t.q6}</legend>
                  {t.goalOptions.map((option) => (
                    <label className="choice" key={option}>
                      <input type="checkbox" checked={answers.fitness_goals.includes(option)} onChange={() => toggleListAnswer("fitness_goals", option)} />{option}
                    </label>
                  ))}
                </fieldset>
                {answers.fitness_goals.includes(t.goalOptions[t.goalOptions.length - 1]) && (
                  <label>{t.other}<input name="fitness_goals_other" value={answers.fitness_goals_other} onChange={updateAnswer} /></label>
                )}

                <fieldset>
                  <legend>{t.q7}</legend>
                  {t.routineOptions.map((option) => (
                    <label className="choice" key={option}>
                      <input type="radio" name="current_routine" value={option} checked={answers.current_routine === option} onChange={updateAnswer} required />{option}
                    </label>
                  ))}
                </fieldset>

                <fieldset>
                  <legend>{t.q8}</legend>
                  {t.barrierOptions.map((option) => (
                    <label className="choice" key={option}>
                      <input type="checkbox" checked={answers.consistency_barriers.includes(option)} onChange={() => toggleListAnswer("consistency_barriers", option)} />{option}
                    </label>
                  ))}
                </fieldset>
                {answers.consistency_barriers.includes(t.barrierOptions[t.barrierOptions.length - 1]) && (
                  <label>{t.other}<input name="consistency_barriers_other" value={answers.consistency_barriers_other} onChange={updateAnswer} /></label>
                )}

                <label>{t.q9}<textarea name="wellbeing_priority" value={answers.wellbeing_priority} onChange={updateAnswer} required /></label>
                <label>{t.q10}<textarea name="desired_change" value={answers.desired_change} onChange={updateAnswer} required /></label>

                <fieldset>
                  <legend>{t.q11}</legend>
                  {t.commitmentOptions.map((option) => (
                    <label className="choice" key={option}>
                      <input type="radio" name="commitment" value={option} checked={answers.commitment === option} onChange={updateAnswer} required />{option}
                    </label>
                  ))}
                </fieldset>

                <fieldset>
                  <legend>{t.q12}</legend>
                  <label className="choice"><input type="radio" name="training_interest" value="group" checked={answers.training_interest === "group"} onChange={updateAnswer} required />{t.group}</label>
                  <label className="choice"><input type="radio" name="training_interest" value="private" checked={answers.training_interest === "private"} onChange={updateAnswer} />{t.private}</label>
                  <label className="choice"><input type="radio" name="training_interest" value="both" checked={answers.training_interest === "both"} onChange={updateAnswer} />{t.both}</label>
                </fieldset>

                <label>{t.q13}<textarea name="availability" value={answers.availability} onChange={updateAnswer} placeholder={t.q13Hint} required /></label>

                {message && <p className="message" role="alert">{message}</p>}
                <div className="button-row">
                  <button className="secondary" type="button" onClick={() => goToStep(1)}>{t.back}</button>
                  <button className="primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "…" : t.submit}<span>↗</span></button>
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
          <div className="art-center"><span className="art-b">B</span><span className="art-p">P</span></div>
          <p className="art-caption">STRENGTH<br />IN MOTION</p>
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


function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("info@bodypulsedakar.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let active = true;
    async function initialize() {
      if (!supabase) {
        setError("Database connection is not configured.");
        setLoading(false);
        return;
      }
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      setSession(data?.session || null);
      setLoading(false);
    }
    initialize();
    const { data: listener } = supabase?.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    }) || { data: { subscription: null } };
    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session) loadApplications();
  }, [session]);

  async function signIn(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    setBusy(false);
    if (signInError) setError(signInError.message);
    else {
      setSession(data.session);
      setPassword("");
    }
  }

  async function loadApplications() {
    setBusy(true);
    setError("");
    const { data, error: fetchError } = await supabase
      .from("january_2027_applications")
      .select("*")
      .order("created_at", { ascending: false });
    setBusy(false);
    if (fetchError) setError(fetchError.message);
    else {
      setApplications(data || []);
      if (selected) {
        const refreshed = (data || []).find((item) => item.id === selected.id);
        setSelected(refreshed || null);
      }
    }
  }

  async function changeStatus(id, nextStatus) {
    setBusy(true);
    setError("");
    const { error: updateError } = await supabase
      .from("january_2027_applications")
      .update({ status: nextStatus })
      .eq("id", id);
    setBusy(false);
    if (updateError) setError(updateError.message);
    else await loadApplications();
  }

  async function signOut() {
    await supabase.auth.signOut();
    setApplications([]);
    setSelected(null);
    setSession(null);
  }

  const filtered = applications.filter((app) => filter === "all" || app.status === filter);
  const panel = {
    minHeight: "100vh", background: "#f5f2ed", color: "#24211e",
    fontFamily: "Arial, sans-serif", padding: "32px", boxSizing: "border-box"
  };
  const button = {
    border: "1px solid #282522", background: "#282522", color: "#fff",
    padding: "11px 16px", cursor: "pointer", letterSpacing: ".06em",
    fontSize: "11px", textTransform: "uppercase"
  };
  const field = {
    width: "100%", padding: "13px", border: "1px solid #cfc9c0",
    background: "#fff", boxSizing: "border-box", fontSize: "15px"
  };

  if (loading) return <main style={panel}>Loading administrator access…</main>;

  if (!session) {
    return (
      <main style={{ ...panel, display: "grid", placeItems: "center" }}>
        <section style={{ width: "min(420px, 100%)", background: "#fff", padding: "36px", boxSizing: "border-box" }}>
          <p style={{ fontSize: "11px", letterSpacing: ".16em" }}>BODY PULSE STUDIOS · PRIVATE</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "34px" }}>Administrator login</h1>
          <p style={{ color: "#68625c", lineHeight: 1.6 }}>January 2027 applications</p>
          <form onSubmit={signIn} style={{ display: "grid", gap: "14px" }}>
            <label style={{ display: "grid", gap: "7px", fontSize: "12px" }}>Email address
              <input style={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label style={{ display: "grid", gap: "7px", fontSize: "12px" }}>Password
              <input style={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>
            {error && <p style={{ color: "#a33", fontSize: "13px" }}>{error}</p>}
            <button style={button} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          </form>
        </section>
      </main>
    );
  }

  const answers = selected?.answers || {};
  const answerLabels = [
    ["enjoyment", "What do you genuinely enjoy doing?"],
    ["stress_reset", "How do you decompress and take care of yourself?"],
    ["exercise_relationship", "Your relationship with exercise"],
    ["body_appreciation", "What do you love most about your body?"],
    ["body_goals", "What would you like to improve?"],
    ["fitness_goals", "Fitness goals for 2027"],
    ["fitness_goals_other", "Other fitness goal"],
    ["current_routine", "Current workout routine"],
    ["consistency_barriers", "What has made consistency difficult?"],
    ["consistency_barriers_other", "Other consistency barrier"],
    ["wellbeing_priority", "When did you last prioritize your wellbeing?"],
    ["desired_change", "What would feeling stronger change?"],
    ["commitment", "Ready to prioritize health in 2027?"],
    ["training_interest", "Training preference"],
    ["availability", "Days and times available"]
  ];

  return (
    <main style={panel}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", borderBottom: "1px solid #d8d1c8", paddingBottom: "22px" }}>
        <div>
          <p style={{ fontSize: "10px", letterSpacing: ".18em" }}>BODY PULSE STUDIOS · PRIVATE ADMIN</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 400, margin: "8px 0" }}>January 2027 Applications</h1>
          <p style={{ color: "#68625c", margin: 0 }}>{applications.length} application{applications.length === 1 ? "" : "s"}</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={{ ...button, background: "transparent", color: "#282522" }} onClick={loadApplications}>Refresh</button>
          <button style={button} onClick={signOut}>Sign out</button>
        </div>
      </header>
      {error && <p style={{ color: "#a33", padding: "12px 0" }}>{error}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(260px, 360px) minmax(0, 1fr)", gap: "24px", marginTop: "24px" }}>
        <section>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
            {["all", "pending", "approved", "declined"].map((value) => (
              <button key={value} onClick={() => setFilter(value)} style={{ ...button, padding: "9px 11px", background: filter === value ? "#282522" : "transparent", color: filter === value ? "#fff" : "#282522" }}>{value}</button>
            ))}
          </div>
          <div style={{ display: "grid", gap: "8px" }}>
            {filtered.map((app) => (
              <button key={app.id} onClick={() => setSelected(app)} style={{ textAlign: "left", padding: "16px", border: selected?.id === app.id ? "2px solid #282522" : "1px solid #d8d1c8", background: "#fff", cursor: "pointer" }}>
                <strong style={{ display: "block", fontSize: "14px", color: "#24211e" }}>{app.full_name}</strong>
                <span style={{ display: "block", color: "#68625c", fontSize: "12px", marginTop: "5px" }}>{app.email}</span>
                <span style={{ display: "block", color: "#68625c", fontSize: "10px", marginTop: "9px", textTransform: "uppercase" }}>{app.status || "pending"} · {new Date(app.created_at).toLocaleDateString()}</span>
              </button>
            ))}
            {!filtered.length && <p style={{ color: "#68625c" }}>No applications in this view yet.</p>}
          </div>
        </section>
        <section style={{ background: "#fff", padding: "24px", minHeight: "420px" }}>
          {!selected ? <p style={{ color: "#68625c" }}>Select an application to read the full response.</p> : <>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", borderBottom: "1px solid #e5e0d9", paddingBottom: "18px" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: ".14em", color: "#68625c" }}>APPLICANT</p>
                <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "27px", margin: "5px 0" }}>{selected.full_name}</h2>
                <p style={{ margin: "5px 0", fontSize: "13px" }}>{selected.email} · {selected.phone}</p>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                <button style={{ ...button, background: "#fff", color: "#282522" }} disabled={busy} onClick={() => changeStatus(selected.id, "pending")}>Pending</button>
                <button style={button} disabled={busy} onClick={() => changeStatus(selected.id, "approved")}>Approve</button>
                <button style={{ ...button, background: "#fff", color: "#282522" }} disabled={busy} onClick={() => changeStatus(selected.id, "declined")}>Decline</button>
              </div>
            </div>
            <div style={{ display: "grid", gap: "18px", marginTop: "20px" }}>
              {answerLabels.map(([key, label]) => (
                <div key={key}>
                  <p style={{ color: "#777069", fontSize: "10px", letterSpacing: ".08em", textTransform: "uppercase", margin: "0 0 6px" }}>{label}</p>
                  <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, margin: 0, fontSize: "14px" }}>
                    {Array.isArray(answers[key]) ? answers[key].join(", ") : (answers[key] || "—")}
                  </p>
                </div>
              ))}
            </div>
          </>}
        </section>
      </div>
      <p style={{ fontSize: "11px", color: "#777069", marginTop: "28px" }}>Applicant information is restricted to authenticated administrators.</p>
    </main>
  );
}
