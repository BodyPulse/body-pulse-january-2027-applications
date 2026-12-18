function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function answerRows(answers) {
  const labels = {
    enjoyment: "What they enjoy",
    stress_reset: "How they decompress",
    exercise_relationship: "Relationship with exercise",
    body_appreciation: "What they love about their body",
    body_goals: "What they would like to improve",
    fitness_goals: "Fitness goals for 2027",
    fitness_goals_other: "Other fitness goal",
    current_routine: "Current workout routine",
    consistency_barriers: "Consistency barriers",
    consistency_barriers_other: "Other consistency barrier",
    wellbeing_priority: "Last time they prioritized wellbeing",
    desired_change: "What feeling stronger would change",
    commitment: "Readiness to commit",
    training_interest: "Training preference",
    availability: "Availability"
  };

  return Object.entries(labels).map(([key, label]) => {
    const raw = answers?.[key];
    const value = Array.isArray(raw) ? raw.join(", ") : (raw || "—");
    return `<tr>
      <td style="padding:10px;border-bottom:1px solid #e8e2da;font-weight:600;vertical-align:top;width:36%">${escapeHtml(label)}</td>
      <td style="padding:10px;border-bottom:1px solid #e8e2da;white-space:pre-wrap">${escapeHtml(value)}</td>
    </tr>`;
  }).join("");
}

async function sendEmail(apiKey, payload) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result?.message || `Resend returned ${response.status}`);
  }
  return result;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/notify-application") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      const origin = request.headers.get("Origin");
      if (!origin || origin !== url.origin) {
        return new Response("Forbidden", { status: 403 });
      }

      if (!env.RESEND_API_KEY) {
        return new Response("Email service is not configured", { status: 503 });
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return new Response("Invalid JSON", { status: 400 });
      }

      const contact = body?.contact || {};
      const answers = body?.answers || {};
      const language = body?.language === "fr" ? "fr" : "en";

      const fullName = String(contact.full_name || "").trim().slice(0, 160);
      const email = String(contact.email || "").trim().slice(0, 254);
      const phone = String(contact.phone || "").trim().slice(0, 60);

      if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone) {
        return new Response("Missing or invalid applicant contact details", { status: 400 });
      }

      const safeName = escapeHtml(fullName);
      const safeEmail = escapeHtml(email);
      const safePhone = escapeHtml(phone);
      const table = answerRows(answers);
      const from = "Body Pulse Applications <applications@updates.bodypulsedakar.com>";

      const ownerEmail = {
        from,
        to: ["info@bodypulsedakar.com"],
        subject: `New January 2027 application — ${fullName}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#282522;max-width:760px;margin:auto">
            <p style="font-size:11px;letter-spacing:2px">BODY PULSE STUDIOS · JANUARY 2027</p>
            <h1 style="font-family:Georgia,serif;font-weight:400">New application received</h1>
            <p><strong>${safeName}</strong><br>${safeEmail}<br>${safePhone}</p>
            <h2 style="font-size:16px;margin-top:28px">Applicant responses</h2>
            <table style="border-collapse:collapse;width:100%;font-size:14px">${table}</table>
            <p style="margin-top:24px"><a href="https://body-pulse-january-2027-applications.bodypulsesn.workers.dev/admin">Open the private admin dashboard</a></p>
          </div>`
      };

      const applicantEmail = {
        from,
        to: [email],
        subject: language === "fr"
          ? "Nous avons bien reçu ta candidature — Body Pulse"
          : "We've received your application — Body Pulse",
        html: language === "fr"
          ? `<div style="font-family:Arial,sans-serif;color:#282522;max-width:600px;margin:auto">
              <p style="font-size:11px;letter-spacing:2px">BODY PULSE STUDIOS · ALMADIES, DAKAR</p>
              <h1 style="font-family:Georgia,serif;font-weight:400">Merci, ${safeName}.</h1>
              <p>Nous avons bien reçu ta candidature pour janvier 2027.</p>
              <p>Notre équipe va prendre le temps de lire tes réponses. Nous te contacterons avec les prochaines étapes.</p>
              <p>À bientôt,<br><strong>Body Pulse Studios</strong></p>
            </div>`
          : `<div style="font-family:Arial,sans-serif;color:#282522;max-width:600px;margin:auto">
              <p style="font-size:11px;letter-spacing:2px">BODY PULSE STUDIOS · ALMADIES, DAKAR</p>
              <h1 style="font-family:Georgia,serif;font-weight:400">Thank you, ${safeName}.</h1>
              <p>We've received your application for January 2027.</p>
              <p>Our team will take the time to review your responses. We'll be in touch with the next steps.</p>
              <p>Speak soon,<br><strong>Body Pulse Studios</strong></p>
            </div>`
      };

      try {
        await sendEmail(env.RESEND_API_KEY, ownerEmail);
        await sendEmail(env.RESEND_API_KEY, applicantEmail);
        return Response.json({ ok: true });
      } catch (error) {
        console.error("Resend email error:", error);
        return new Response("Email delivery failed", { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
