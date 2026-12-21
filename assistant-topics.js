(function () {
    "use strict";
    // Fixed scenario identifiers only; no patient input or credentials.
    const topics = Object.freeze({
        M01: { question: "Que signifie cancer du sein ?", href: "cancer-sein.html" },
        M02: { question: "Quels changements peuvent conduire à demander un examen du col de l’utérus ?", href: "cancer-col-uterus.html" },
        M03: { question: "Comment est recherché le cancer colorectal ?", href: "cancer-colorectal.html" },
        M04: { question: "Comment est défini le cancer de la prostate ?", href: "cancer-prostate.html" },
        M05: { question: "Quels examens sont utilisés pour le cancer du poumon ?", href: "cancer-poumon.html" },
        M06: { question: "Comment organiser l’historique de cancer dans ma famille ?", href: "antecedents-familiaux.html" },
        M07: { question: "Comment accompagner un proche atteint de cancer ?", href: "soutien.html" }
    });
    const released = Object.freeze({
  "M01": {
    "sources": [
      {
        "label": "OMS — Cancer du sein",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer"
      }
    ],
    "chunkId": "ECO-CANCER-SEIN-C002",
    "contentSha256": "82b3ebe403acc0568fb632aa567e2ffbe5fe498bfeb9089d2fb9783876d5148c"
  },
  "M02": {
    "sources": [
      {
        "label": "OMS — Cancer du col de l’utérus",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer"
      },
      {
        "label": "NCI — Symptômes du cancer du col de l’utérus (anglais)",
        "url": "https://www.cancer.gov/types/cervical/symptoms"
      }
    ],
    "chunkId": "ECO-CANCER-COL-UTERUS-C004",
    "contentSha256": "679f54586e76bf305c507e70295f9a3f0492f0771403903315fbfb576e3334ae"
  },
  "M03": {
    "sources": [
      {
        "label": "OMS — Cancer colorectal",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer"
      }
    ],
    "chunkId": "ECO-CANCER-COLORECTAL-C005",
    "contentSha256": "5479216b56f6741f26d2fc227f8962ebc7f255d53dacfe3a0484d927626b95f5"
  },
  "M04": {
    "sources": [
      {
        "label": "NCI — Cancer de la prostate (anglais)",
        "url": "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq"
      }
    ],
    "chunkId": "ECO-CANCER-PROSTATE-C002",
    "contentSha256": "55800ac20396910fdfc24699539b4cf26b8f2663eb1d54d4d7040476c2b62b22"
  },
  "M05": {
    "sources": [
      {
        "label": "OMS — Cancer du poumon",
        "url": "https://www.who.int/fr/news-room/fact-sheets/detail/lung-cancer"
      }
    ],
    "chunkId": "ECO-CANCER-POUMON-C005",
    "contentSha256": "aea309edd235b1e9c11f4ba6a63393b57800426c8fffaa341573ffccb364491f"
  }
});
    const select = document.getElementById("topic-select");
    const question = document.getElementById("topic-question");
    const open = document.getElementById("topic-open");
    const messages = document.getElementById("messages");
    const reset = document.getElementById("reset");
    if (!select || !question || !open || !messages || !reset) return;

    let generation = 0;
    let pending = false;
    function selected() {
        return Object.hasOwn(topics, select.value) ? topics[select.value] : null;
    }
    function render() {
        const topic = selected();
        question.textContent = topic ? topic.question : "Choisissez un sujet pour retrouver la fiche correspondante.";
        open.disabled = !topic || pending;
    }
    function message(text, role) {
        const element = document.createElement("div");
        element.className = "message " + role;
        element.textContent = text;
        messages.appendChild(element);
        return element;
    }

    select.addEventListener("change", render);
    async function documentary(id) {
        const pin = released[id];
        for (const base of ["https://api.ecorose.fr", "https://octobre-rose-production.up.railway.app"]) {
            try {
                const response = await fetch(base + "/api/v1/ai/documentary/answer", {
                    method: "POST", credentials: "omit", cache: "no-store", redirect: "error",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({scenario: id}),
                    signal: AbortSignal.timeout(8000)
                });
                if (!response.ok) continue;
                const data = await response.json();
                if (data.success !== true || data.mode !== "guided-documentary" ||
                    data.release !== "ecorose-five-v1" || data.scenario !== id ||
                    data.acceptsPatientData !== false || data.generativeAiEnabled !== false ||
                    data.medicalAdvice !== false || data.reviewStatus !== "project-owner-attested" ||
                    data.provenance?.chunkId !== pin.chunkId ||
                    data.provenance?.contentSha256 !== pin.contentSha256 ||
                    typeof data.answer !== "string" || !data.answer.trim() || data.answer.length > 8000 ||
                    !Array.isArray(data.sources) || data.sources.length !== pin.sources.length ||
                    !pin.sources.every((source, i) => data.sources[i]?.url === source.url &&
                        data.sources[i]?.label === source.label)) continue;
                const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data.answer));
                const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
                if (hex !== pin.contentSha256) continue;
                return {answer: data.answer, sources: pin.sources};
            } catch (_) { /* Fall back to the existing resource. */ }
        }
        return null;
    }
    function resourceLink(reply, topic) {
        const link = document.createElement("a");
        link.className = "topic-resource";
        link.href = topic.href;
        link.target = "_top";
        link.textContent = "Consulter la fiche ecorose";
        reply.appendChild(link);
    }
    open.addEventListener("click", async function () {
        const topic = selected();
        const id = select.value;
        if (!topic || pending) return;
        const current = ++generation;
        pending = true;
        render();
        message(topic.question, "user");
        const reply = message("Recherche de la ressource…", "bot");
        try {
            const result = Object.hasOwn(released, id) ? await documentary(id) : null;
            if (current !== generation || !reply.isConnected) return;
            if (result) {
                reply.textContent = result.answer;
                const refs = document.createElement("div");
                refs.className = "topic-sources";
                refs.textContent = "Sources :";
                for (const source of result.sources) {
                    const link = document.createElement("a");
                    link.href = source.url;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    link.textContent = source.label;
                    refs.appendChild(link);
                }
                reply.appendChild(refs);
                const note = document.createElement("p");
                note.className = "topic-disclaimer";
                note.textContent = "Information générale, sans diagnostic ni prescription.";
                reply.appendChild(note);
            } else {
                reply.textContent = "Voici la ressource ecorose associée à votre question. Aucun extrait documentaire n’est disponible pour le moment.";
            }
            resourceLink(reply, topic);
            reply.scrollIntoView({behavior: "smooth", block: "nearest"});
        } finally {
            if (current === generation) {
                pending = false;
                render();
            }
        }
    });
    reset.addEventListener("click", function () {
        generation++;
        pending = false;
        select.value = "";
        render();
    });

    const initial = new URLSearchParams(window.location.search).get("topic");
    if (initial && Object.hasOwn(topics, initial)) select.value = initial;
    render();
})();
