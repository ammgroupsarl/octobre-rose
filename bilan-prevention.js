(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const questions = [
        {
            title: "Dans quelle tranche d'âge vous situez-vous ?",
            options: [
                "Moins de 18 ans",
                "18 à 29 ans",
                "30 à 39 ans",
                "40 à 49 ans",
                "50 à 59 ans",
                "60 ans et plus"
            ]
        },
        {
            title: "Consommez-vous actuellement du tabac ?",
            options: ["Oui", "Non", "Anciennement"]
        },
        {
            title: "Consommez-vous des boissons alcoolisées ?",
            options: ["Oui", "Non"]
        },
        {
            title: "Pratiquez-vous régulièrement une activité physique ?",
            options: ["Oui", "Occasionnellement", "Rarement"]
        },
        {
            title: "Avez-vous connaissance de cas de cancer dans votre famille ?",
            options: ["Oui", "Non", "Je ne sais pas"]
        },
        {
            title: "Avez-vous déjà discuté des vaccins contre le HPV ou l'hépatite B avec un professionnel ?",
            options: ["Oui", "Non", "Je ne sais pas"]
        },
        {
            title: "Avez-vous déjà discuté du dépistage des cancers avec un professionnel ?",
            options: ["Oui", "Non", "Je ne sais pas"]
        },
        {
            title: "Avez-vous remarqué un changement inhabituel ou persistant concernant votre santé ?",
            options: ["Oui", "Non", "Je ne sais pas"]
        }
    ];

    const assessment = $("er-assessment");
    const startPanel = $("er-start-panel");
    const questionPanel = $("er-question-panel");
    const resultPanel = $("er-result-panel");

    if (!assessment || !startPanel ||
        !questionPanel || !resultPanel) return;

    let step = 0;
    let answers = Array(questions.length).fill(null);

    function showPanel(panel) {
        [startPanel, questionPanel, resultPanel]
            .forEach(item => {
                item.hidden = item !== panel;
            });
    }

    function renderQuestion() {
        showPanel(questionPanel);

        const question = questions[step];

        $("er-step-label").textContent =
            "Question " + (step + 1) +
            " sur " + questions.length;

        $("er-progress-label").textContent =
            Math.round((step + 1) /
                questions.length * 100) + " %";

        $("er-progress").value = step + 1;
        $("er-question-title").textContent = question.title;

        const options = $("er-options");
        options.replaceChildren();

        question.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "er-answer-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "prevention-answer";
            radio.value = String(index);
            radio.checked = answers[step] === option;

            const text = document.createElement("span");
            text.textContent = option;

            if (radio.checked) {
                label.classList.add("is-selected");
            }

            radio.addEventListener("change", () => {
                answers[step] = option;

                options.querySelectorAll("label")
                    .forEach(item => {
                        item.classList.toggle(
                            "is-selected",
                            item === label
                        );
                    });

                $("er-next").disabled = false;
            });

            label.append(radio, text);
            options.appendChild(label);
        });

        $("er-back").disabled = step === 0;
        $("er-next").disabled = answers[step] === null;

        $("er-next").textContent =
            step === questions.length - 1
                ? "Voir ma synthèse"
                : "Suivant →";

        $("er-question-title").focus();
    }

    function addResult(title, description, priority = false) {
        const item = document.createElement("article");

        item.className = "er-result-item" +
            (priority ? " er-result-priority" : "");

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        item.append(heading, paragraph);
        $("er-result-items").appendChild(item);
    }

    function renderResults() {
        showPanel(resultPanel);

        $("er-result-items").replaceChildren();

        const completed = answers.filter(
            answer => answer !== null
        ).length;

        $("er-result-intro").textContent =
            completed + " question(s) renseignée(s) sur " +
            questions.length +
            ". Voici des repères à discuter avec un professionnel.";

        if (answers[0] === "Moins de 18 ans") {
            addResult(
                "Information pour les mineurs",
                "Ce questionnaire est destiné aux adultes. " +
                "Parlez de vos questions de santé avec un " +
                "professionnel et, si possible, un adulte de confiance."
            );

            $("er-result-title").focus();
            return;
        }

        if (answers[7] === "Oui") {
            addResult(
                "Changement inhabituel ou persistant",
                "Prenez rendez-vous avec un professionnel " +
                "pour faire évaluer ce changement. " +
                "N'attendez pas un dépistage de routine.",
                true
            );
        }

        if (answers[1] === "Oui") {
            addResult(
                "Tabac",
                "Discutez des possibilités d'accompagnement " +
                "pour arrêter de fumer."
            );
        }

        if (answers[1] === "Anciennement") {
            addResult(
                "Ancienne consommation de tabac",
                "Poursuivez vos efforts et informez votre " +
                "médecin de votre ancienne consommation."
            );
        }

        if (answers[2] === "Oui") {
            addResult(
                "Consommation d'alcool",
                "Réduire ou éviter l'alcool contribue " +
                "à réduire certains risques de cancer."
            );
        }

        if (["Occasionnellement", "Rarement"]
            .includes(answers[3])) {
            addResult(
                "Activité physique",
                "Envisagez une activité régulière adaptée " +
                "à votre état de santé et à vos capacités."
            );
        }

        if (["Oui", "Je ne sais pas"]
            .includes(answers[4])) {
            addResult(
                "Antécédents familiaux",
                "Renseignez-vous, lorsque cela est possible, " +
                "sur les cancers survenus dans votre famille " +
                "et partagez ces informations avec votre médecin."
            );
        }

        if (["Non", "Je ne sais pas"]
            .includes(answers[5])) {
            addResult(
                "Vaccination",
                "Demandez à un professionnel si les vaccins " +
                "contre le HPV ou l'hépatite B sont adaptés " +
                "à votre situation."
            );
        }

        addResult(
            "Dépistage",
            "Discutez avec un professionnel des examens " +
            "adaptés à votre âge, vos antécédents, " +
            "votre situation et les recommandations applicables."
        );

        addResult(
            "Habitudes de vie",
            "Une alimentation équilibrée, une activité " +
            "physique adaptée et l'absence de tabac " +
            "font partie des démarches générales de prévention."
        );

        if (completed < questions.length) {
            addResult(
                "Réponses non renseignées",
                "Les questions ignorées n'ont pas été interprétées. " +
                "Cette synthèse ne permet aucune conclusion " +
                "sur votre état de santé."
            );
        }

        $("er-result-title").focus();
    }

    function advance() {
        if (step === 0 &&
            answers[0] === "Moins de 18 ans") {
            renderResults();
            return;
        }

        if (step < questions.length - 1) {
            step += 1;
            renderQuestion();
        } else {
            renderResults();
        }
    }

    function reset() {
        answers = Array(questions.length).fill(null);
        step = 0;
        $("er-result-items").replaceChildren();
        $("er-result-intro").textContent = "";
        $("er-options").replaceChildren();
        showPanel(startPanel);
        $("er-start").focus();
    }

    $("er-start").addEventListener("click", () => {
        step = 0;
        renderQuestion();
    });

    $("er-next").addEventListener("click", () => {
        if (answers[step] !== null) advance();
    });

    $("er-back").addEventListener("click", () => {
        if (step > 0) {
            step -= 1;
            renderQuestion();
        }
    });

    $("er-skip").addEventListener("click", () => {
        answers[step] = null;
        advance();
    });

    $("er-reset").addEventListener("click", reset);

    $("er-print").addEventListener("click", () => {
        window.print();
    });

    window.addEventListener("pagehide", event => {
        if (event.persisted) reset();
    });

    assessment.hidden = false;
    showPanel(startPanel);
})();