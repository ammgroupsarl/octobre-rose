(function () {
    "use strict";
    // Public navigation only. No draft answer, credential, patient data or API call.
    const topics = Object.freeze({
        M01: { question: "Que signifie cancer du sein ?", href: "cancer-sein.html" },
        M02: { question: "Quels changements peuvent conduire à demander un examen du col de l’utérus ?", href: "cancer-col-uterus.html" },
        M03: { question: "Comment est recherché le cancer colorectal ?", href: "cancer-colorectal.html" },
        M04: { question: "Comment est défini le cancer de la prostate ?", href: "cancer-prostate.html" },
        M05: { question: "Quels examens sont utilisés pour le cancer du poumon ?", href: "cancer-poumon.html" },
        M06: { question: "Comment organiser l’historique de cancer dans ma famille ?", href: "antecedents-familiaux.html" },
        M07: { question: "Comment accompagner un proche atteint de cancer ?", href: "soutien.html" }
    });
    const select = document.getElementById("topic-select");
    const question = document.getElementById("topic-question");
    const open = document.getElementById("topic-open");
    const messages = document.getElementById("messages");
    const reset = document.getElementById("reset");
    if (!select || !question || !open || !messages || !reset) return;

    function selected() {
        return Object.hasOwn(topics, select.value) ? topics[select.value] : null;
    }
    function render() {
        const topic = selected();
        question.textContent = topic ? topic.question : "Choisissez un sujet pour retrouver la fiche correspondante.";
        open.disabled = !topic;
    }
    function message(text, role) {
        const element = document.createElement("div");
        element.className = "message " + role;
        element.textContent = text;
        messages.appendChild(element);
        return element;
    }

    select.addEventListener("change", render);
    open.addEventListener("click", function () {
        const topic = selected();
        if (!topic) return;
        message(topic.question, "user");
        const reply = message("Voici la ressource ecorose associée à votre question. Les réponses médicales automatiques ne sont pas encore disponibles.", "bot");
        const link = document.createElement("a");
        link.className = "topic-resource";
        link.href = topic.href;
        link.target = "_top";
        link.textContent = "Consulter la ressource";
        reply.appendChild(link);
        link.focus({preventScroll: true});
        reply.scrollIntoView({behavior: "smooth", block: "nearest"});
    });
    reset.addEventListener("click", function () {
        select.value = "";
        render();
    });

    const initial = new URLSearchParams(window.location.search).get("topic");
    if (initial && Object.hasOwn(topics, initial)) select.value = initial;
    render();
})();
