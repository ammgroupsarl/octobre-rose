(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const app = $("er-consult-app");
    const form = $("er-consult-form");
    const result = $("er-consult-result");
    const content = $("er-consult-result-content");

    if (!app || !form || !result || !content) return;

    const questions = Array.from(
        form.querySelectorAll(".er-consult-question")
    );

    const groups = [
        {
            title: "1. Motif de consultation",
            fields: [
                ["er-consult-reason", "Motif"],
                ["er-consult-concern", "Préoccupation principale"]
            ]
        },
        {
            title: "2. Symptômes et évolution",
            fields: [
                ["er-consult-symptoms", "Symptômes déclarés"],
                ["er-consult-onset", "Apparition"],
                ["er-consult-evolution", "Évolution"],
                ["er-consult-impact", "Impact quotidien"]
            ]
        },
        {
            title: "3. Antécédents médicaux",
            fields: [
                ["er-consult-history", "Antécédents personnels"],
                ["er-consult-family", "Antécédents familiaux"]
            ]
        },
        {
            title: "4. Traitements et allergies",
            fields: [
                ["er-consult-treatment", "Traitements déclarés"],
                ["er-consult-allergies", "Allergies déclarées"]
            ]
        }
    ];

    function makeText(tag, value) {
        const element = document.createElement(tag);
        element.textContent = value;
        return element;
    }

    function readValue(id) {
        return $(id).value.trim();
    }

    function selectedQuestions() {
        return questions
            .filter(input => input.checked)
            .map(input => input.closest("label")
                .querySelector("span")
                .textContent
                .replace(/\s+/g, " ")
                .trim()
            );
    }

    function renderChecks() {
        questions.forEach(input => {
            input.closest("label").classList.toggle(
                "is-selected",
                input.checked
            );
        });
    }

    function hasInformation() {
        const fields = groups.flatMap(group => group.fields);

        return fields.some(([id]) => readValue(id)) ||
            selectedQuestions().length > 0 ||
            readValue("er-consult-custom") !== "";
    }

    function createBlock(title) {
        const block = document.createElement("section");
        block.className = "er-consult-result-block";
        block.appendChild(makeText("h3", title));
        return block;
    }

    function renderGroup(group) {
        const block = createBlock(group.title);
        const list = document.createElement("dl");

        let count = 0;

        group.fields.forEach(([id, label]) => {
            const value = readValue(id);

            if (!value) return;

            list.append(
                makeText("dt", label),
                makeText("dd", value)
            );

            count++;
        });

        if (count === 0) {
            block.appendChild(
                makeText("p", "Non renseigné.")
            );
        } else {
            block.appendChild(list);
        }

        content.appendChild(block);
    }

    function renderQuestions() {
        const block = createBlock(
            "5. Questions pour le professionnel"
        );

        const items = selectedQuestions();
        const custom = readValue("er-consult-custom");

        if (custom) items.push(custom);

        if (items.length === 0) {
            block.appendChild(
                makeText("p", "Non renseigné.")
            );
        } else {
            const list = document.createElement("ul");

            items.forEach(item => {
                list.appendChild(makeText("li", item));
            });

            block.appendChild(list);
        }

        content.appendChild(block);
    }

    function renderResult() {
        content.replaceChildren();

        groups.forEach(renderGroup);
        renderQuestions();

        $("er-consult-date").textContent =
            "Fiche préparée le " +
            new Date().toLocaleDateString("fr-FR");

        form.hidden = true;
        result.hidden = false;

        $("er-consult-result-title").focus();
    }

    function resetAll() {
        form.reset();
        renderChecks();

        content.replaceChildren();

        $("er-consult-date").textContent = "";
        $("er-consult-status").textContent = "";

        result.hidden = true;
        form.hidden = false;

        form.querySelectorAll("details")
            .forEach((panel, index) => {
                panel.open = index === 0;
            });

        document.body.classList.remove(
            "er-consult-print"
        );
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!hasInformation()) {
            $("er-consult-status").textContent =
                "Renseignez au moins une information " +
                "ou sélectionnez une question.";
            return;
        }

        $("er-consult-status").textContent = "";
        renderResult();
    });

    questions.forEach(input => {
        input.addEventListener("change", renderChecks);
    });

    $("er-consult-edit").addEventListener("click", () => {
        result.hidden = true;
        form.hidden = false;

        $("er-consult-reason").focus();
    });

    $("er-consult-reset").addEventListener("click", () => {
        if (!window.confirm(
            "Effacer toutes les informations saisies ?"
        )) return;

        resetAll();

        $("er-consult-status").textContent =
            "Toutes les informations ont été effacées.";

        $("er-consult-reason").focus();
    });

    function cleanupPrint() {
        document.body.classList.remove(
            "er-consult-print"
        );
    }

    $("er-consult-print").addEventListener("click", () => {
        if (result.hidden) return;

        if (!window.confirm(
            "Cette fiche peut contenir des informations " +
            "médicales sensibles. Une impression ou un PDF " +
            "enregistré conservera une copie de ces informations. " +
            "Souhaitez-vous continuer ?"
        )) return;

        document.body.classList.add("er-consult-print");

        try {
            window.print();
        } finally {
            cleanupPrint();
        }
    });

    window.addEventListener("afterprint", cleanupPrint);

    window.addEventListener("pagehide", resetAll);

    window.addEventListener("pageshow", event => {
        if (event.persisted) resetAll();
    });

    resetAll();
    app.hidden = false;
})();