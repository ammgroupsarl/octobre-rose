(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const controls = $("er-screening-controls");
    const search = $("er-screening-search");
    const catalog = $("er-screening-catalog");

    if (!controls || !search || !catalog) return;

    const cards = Array.from(
        catalog.querySelectorAll(".er-screening-card")
    );

    const filters = Array.from(
        controls.querySelectorAll("[data-filter]")
    );

    const checks = Array.from(
        document.querySelectorAll(
            ".er-screening-check input[type=checkbox]"
        )
    );

    let activeFilter = "all";

    const normalize = value => value
        .toLowerCase()
        .replace(/œ/g, "oe")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    function renderCatalog() {
        const query = normalize(search.value);
        let visible = 0;

        cards.forEach(card => {
            const content = normalize(
                card.textContent + " " +
                card.dataset.keywords
            );

            const matchesQuery = query
                .split(/\s+/)
                .every(term => content.includes(term));

            const matchesCategory =
                activeFilter === "all" ||
                card.dataset.category === activeFilter;

            const show = matchesQuery && matchesCategory;

            card.hidden = !show;

            if (show) visible++;
        });

        $("er-screening-count").textContent =
            visible + " examen(s) ou démarche(s)";

        $("er-screening-empty").hidden = visible !== 0;
    }

    search.addEventListener("input", renderCatalog);

    filters.forEach(button => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;

            filters.forEach(item => {
                item.setAttribute(
                    "aria-pressed",
                    String(item === button)
                );
            });

            renderCatalog();
        });
    });

    function selectedQuestions() {
        return checks
            .filter(check => check.checked)
            .map(check => check.closest("label")
                .querySelector("span")
                .textContent
                .replace(/\s+/g, " ")
                .trim()
            );
    }

    function renderChecklist() {
        checks.forEach(check => {
            check.closest("label").classList.toggle(
                "is-selected",
                check.checked
            );
        });

        const count = selectedQuestions().length;

        $("er-screening-selected").textContent =
            count + " question(s) sélectionnée(s).";

        $("er-screening-print").disabled = count === 0;
    }

    checks.forEach(check => {
        check.addEventListener(
            "change",
            renderChecklist
        );
    });

    function resetChecklist() {
        checks.forEach(check => {
            check.checked = false;
        });

        renderChecklist();
    }

    $("er-screening-reset").addEventListener(
        "click",
        resetChecklist
    );

    function cleanupPrint() {
        document.body.classList.remove(
            "er-screening-print"
        );

        $("er-screening-print-sheet").hidden = true;

        $("er-screening-print-list").replaceChildren();
    }

    $("er-screening-print").addEventListener("click", () => {
        const selected = selectedQuestions();

        if (!selected.length) return;

        const list = $("er-screening-print-list");
        list.replaceChildren();

        selected.forEach(question => {
            const item = document.createElement("li");
            item.textContent = question;
            list.appendChild(item);
        });

        $("er-screening-print-sheet").hidden = false;

        document.body.classList.add(
            "er-screening-print"
        );

        try {
            window.print();
        } finally {
            cleanupPrint();
        }
    });

    window.addEventListener("afterprint", cleanupPrint);

    window.addEventListener("pagehide", () => {
        resetChecklist();
        cleanupPrint();
    });

    controls.hidden = false;

    $("er-screening-check-actions").hidden = false;

    resetChecklist();
    renderCatalog();
})();