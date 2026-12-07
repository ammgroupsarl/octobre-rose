(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const data = window.EchoRoseQuizData;

    if (!Array.isArray(data) || !data.length) return;

    const app = $("er-quiz-app");
    const home = $("er-quiz-home");
    const game = $("er-quiz-game");
    const result = $("er-quiz-result");
    const catalog = $("er-quiz-catalog");
    const options = $("er-quiz-options");
    const feedback = $("er-quiz-feedback");
    const next = $("er-quiz-next");

    let activeQuiz = null;
    let position = 0;
    let answers = [];
    let locked = false;

    function make(tag, text, className) {
        const element = document.createElement(tag);

        if (text !== undefined) {
            element.textContent = text;
        }

        if (className) {
            element.className = className;
        }

        return element;
    }

    function showScreen(screen) {
        home.hidden = screen !== home;
        game.hidden = screen !== game;
        result.hidden = screen !== result;
    }

    function renderCatalog() {
        catalog.replaceChildren();

        data.forEach(quiz => {
            const card = make(
                "button",
                undefined,
                "er-card er-card-interactive er-quiz-card"
            );

            card.type = "button";

            const icon = make(
                "span",
                quiz.icon,
                "er-card-icon"
            );

            icon.setAttribute("aria-hidden", "true");

            card.append(
                icon,
                make("h3", quiz.title),
                make("p", quiz.description),
                make(
                    "span",
                    quiz.questions.length + " questions",
                    "er-quiz-meta"
                ),
                make(
                    "span",
                    "Commencer le quiz →",
                    "er-tool-link"
                )
            );

            card.addEventListener("click", () => {
                startQuiz(quiz);
            });

            catalog.appendChild(card);
        });
    }

    function startQuiz(quiz) {
        activeQuiz = quiz;
        position = 0;
        answers = [];
        locked = false;

        $("er-quiz-review").replaceChildren();

        showScreen(game);
        renderQuestion();
    }

    function renderQuestion() {
        const question = activeQuiz.questions[position];

        locked = false;

        $("er-quiz-theme").textContent =
            activeQuiz.title;

        $("er-quiz-counter").textContent =
            "Question " + (position + 1) +
            " / " + activeQuiz.questions.length;

        $("er-quiz-progress").max =
            activeQuiz.questions.length;

        $("er-quiz-progress").value = position;

        $("er-quiz-question").textContent = question.q;

        options.replaceChildren();

        feedback.hidden = true;
        feedback.classList.remove("is-incorrect");

        $("er-quiz-feedback-title").textContent = "";
        $("er-quiz-explanation").textContent = "";

        next.disabled = true;

        next.textContent =
            position === activeQuiz.questions.length - 1
                ? "Voir mon résultat"
                : "Question suivante";

        question.a.forEach((answer, index) => {
            const button = make(
                "button",
                undefined,
                "er-quiz-option"
            );

            button.type = "button";

            button.append(
                make(
                    "span",
                    String.fromCharCode(65 + index),
                    "er-quiz-letter"
                ),
                make(
                    "span",
                    answer,
                    "er-quiz-option-text"
                )
            );

            button.addEventListener("click", () => {
                selectAnswer(index);
            });

            options.appendChild(button);
        });

        $("er-quiz-question").focus();
    }

    function selectAnswer(index) {
        if (locked || !activeQuiz) return;

        locked = true;

        const question = activeQuiz.questions[position];
        const correct = index === question.c;

        answers.push(index);

        Array.from(options.children).forEach((button, i) => {
            button.disabled = true;

            if (i === question.c) {
                button.classList.add("is-correct");

                button.appendChild(
                    make("span", "Correct")
                );
            } else if (i === index) {
                button.classList.add("is-incorrect");

                button.appendChild(
                    make("span", "Incorrect")
                );
            }
        });

        feedback.classList.toggle(
            "is-incorrect",
            !correct
        );

        $("er-quiz-feedback-title").textContent =
            correct
                ? "Bonne réponse !"
                : "La bonne réponse est : " +
                    question.a[question.c];

        $("er-quiz-explanation").textContent =
            question.e;

        feedback.hidden = false;

        $("er-quiz-progress").value =
            position + 1;

        next.disabled = false;
    }

    function renderResult() {
        const total = activeQuiz.questions.length;

        const score = answers.filter(
            (answer, i) =>
                answer === activeQuiz.questions[i].c
        ).length;

        $("er-quiz-score").textContent =
            score + " / " + total;

        let message;

        if (score === total) {
            message =
                "Excellent résultat ! Continuez à approfondir vos connaissances.";
        } else if (score >= Math.ceil(total / 2)) {
            message =
                "Vous avez acquis plusieurs connaissances utiles. Relisez les explications pour progresser.";
        } else {
            message =
                "Chaque question est une occasion d'apprendre. Consultez les corrections et réessayez.";
        }

        $("er-quiz-result-message").textContent =
            message;

        const review = $("er-quiz-review");

        review.replaceChildren();

        activeQuiz.questions.forEach((question, i) => {
            const correct = answers[i] === question.c;

            const item = make(
                "article",
                undefined,
                "er-quiz-review-item"
            );

            const status = make(
                "p",
                correct
                    ? "Bonne réponse"
                    : "Réponse incorrecte",
                "er-quiz-review-status"
            );

            if (!correct) {
                status.classList.add("is-incorrect");
            }

            item.append(
                make("h4", (i + 1) + ". " + question.q),
                status,
                make(
                    "p",
                    "Votre réponse : " +
                    question.a[answers[i]]
                ),
                make(
                    "p",
                    "Bonne réponse : " +
                    question.a[question.c]
                ),
                make("p", question.e)
            );

            review.appendChild(item);
        });

        $("er-quiz-resource").href =
            activeQuiz.link;

        $("er-quiz-source").href =
            activeQuiz.source;

        showScreen(result);

        $("er-quiz-result-title").focus();
    }

    function resetQuiz() {
        activeQuiz = null;
        position = 0;
        answers = [];
        locked = false;

        options.replaceChildren();

        $("er-quiz-review").replaceChildren();
        $("er-quiz-score").textContent = "";
        $("er-quiz-result-message").textContent = "";

        feedback.hidden = true;
        next.disabled = true;

        showScreen(home);
    }

    next.addEventListener("click", () => {
        if (!locked || !activeQuiz) return;

        locked = false;

        position++;

        if (position >= activeQuiz.questions.length) {
            renderResult();
        } else {
            renderQuestion();
        }
    });

    $("er-quiz-quit").addEventListener("click", () => {
        if (answers.length > 0 &&
            !window.confirm(
                "Quitter ce quiz ? Votre progression sera perdue."
            )) {
            return;
        }

        resetQuiz();

        catalog.querySelector("button")?.focus();
    });

    $("er-quiz-restart").addEventListener("click", () => {
        if (activeQuiz) startQuiz(activeQuiz);
    });

    $("er-quiz-back").addEventListener("click", () => {
        resetQuiz();

        catalog.querySelector("button")?.focus();
    });

    window.addEventListener("pagehide", resetQuiz);

    window.addEventListener("pageshow", event => {
        if (event.persisted) resetQuiz();
    });

    renderCatalog();
    resetQuiz();

    app.hidden = false;
})();