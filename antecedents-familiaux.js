(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const app = $("er-family-app");
    const form = $("er-family-form");

    if (!app || !form) return;

    let entries = [];
    let editingId = null;
    let nextId = 1;

    const fields = {
        relative: $("er-relative"),
        side: $("er-family-side"),
        cancer: $("er-family-cancer"),
        age: $("er-family-age"),
        certainty: $("er-family-certainty")
    };

    function notify(message) {
        $("er-family-status").textContent = message;
    }

    function resetForm() {
        form.reset();
        editingId = null;

        $("er-family-form-title").textContent =
            "Ajouter un antécédent";

        $("er-family-submit").textContent =
            "Ajouter à mon historique";

        $("er-family-cancel").hidden = true;
    }

    function makeText(tag, text, className) {
        const node = document.createElement(tag);
        node.textContent = text;

        if (className) {
            node.className = className;
        }

        return node;
    }

    function render() {
        const list = $("er-family-list");
        list.replaceChildren();

        const count = entries.length;

        $("er-family-count").textContent =
            count + (count > 1 ? " entrées" : " entrée");

        $("er-family-empty").hidden = count > 0;
        $("er-family-summary").hidden = count === 0;
        $("er-family-print").disabled = count === 0;
        $("er-family-clear").disabled = count === 0;

        let maternal = 0;
        let paternal = 0;
        let other = 0;

        entries.forEach(entry => {

            if (entry.side === "Maternelle") {
                maternal++;
            } else if (entry.side === "Paternelle") {
                paternal++;
            } else {
                other++;
            }

            const article = document.createElement("article");
            article.className = "er-family-entry";

            article.append(
                makeText(
                    "h3",
                    entry.relative + " — " + entry.cancer
                ),
                makeText(
                    "p",
                    "Branche : " + entry.side
                ),
                makeText(
                    "p",
                    "Âge au diagnostic : " + entry.age
                ),
                makeText(
                    "p",
                    "Information : " + entry.certainty
                )
            );

            const actions = document.createElement("div");
            actions.className = "er-family-entry-actions";

            const edit = makeText("button", "Modifier");
            edit.type = "button";

            edit.setAttribute(
                "aria-label",
                "Modifier l'entrée " + entry.id +
                " : " + entry.relative
            );

            edit.addEventListener("click", () => {
                startEdit(entry.id);
            });

            const remove = makeText(
                "button",
                "Supprimer",
                "er-family-delete"
            );

            remove.type = "button";

            remove.setAttribute(
                "aria-label",
                "Supprimer l'entrée " + entry.id +
                " : " + entry.relative
            );

            remove.addEventListener("click", () => {
                deleteEntry(entry.id);
            });

            actions.append(edit, remove);
            article.appendChild(actions);
            list.appendChild(article);
        });

        $("er-count-maternal").textContent = maternal;
        $("er-count-paternal").textContent = paternal;
        $("er-count-other").textContent = other;
    }

    function startEdit(id) {
        const entry = entries.find(item => item.id === id);

        if (!entry) return;

        editingId = id;

        Object.keys(fields).forEach(key => {
            fields[key].value = entry[key];
        });

        $("er-family-form-title").textContent =
            "Modifier un antécédent";

        $("er-family-submit").textContent =
            "Enregistrer la modification";

        $("er-family-cancel").hidden = false;

        fields.relative.focus();
    }

    function deleteEntry(id) {
        if (!window.confirm("Supprimer cet antécédent ?")) {
            return;
        }

        entries = entries.filter(item => item.id !== id);

        if (editingId === id) {
            resetForm();
        }

        render();
        notify("Antécédent supprimé.");
        fields.relative.focus();
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const data = {};

        Object.keys(fields).forEach(key => {
            data[key] = fields[key].value;
        });

        if (Object.values(data).some(value => !value)) {
            notify("Veuillez renseigner les champs.");
            return;
        }

        if (editingId !== null) {

            const index = entries.findIndex(
                item => item.id === editingId
            );

            if (index === -1) {
                resetForm();
                return;
            }

            entries[index] = {
                id: editingId,
                ...data
            };

            notify("Antécédent modifié.");

        } else {

            if (entries.length >= 100) {
                notify("Limite de 100 entrées atteinte.");
                return;
            }

            entries.push({
                id: nextId++,
                ...data
            });

            notify("Antécédent ajouté.");
        }

        resetForm();
        render();
        fields.relative.focus();
    });

    $("er-family-cancel").addEventListener("click", () => {
        resetForm();
        notify("Modification annulée.");
        fields.relative.focus();
    });

    function clearAll() {
        entries = [];
        nextId = 1;
        resetForm();
        render();
        notify("");
    }

    $("er-family-clear").addEventListener("click", () => {
        if (!window.confirm(
            "Effacer toutes les informations saisies ?"
        )) {
            return;
        }

        clearAll();
        notify("Historique effacé.");
        fields.relative.focus();
    });

    $("er-family-print").addEventListener("click", () => {
        if (entries.length === 0) return;

        if (window.confirm(
            "L'impression ou l'enregistrement en PDF " +
            "peut conserver des informations familiales sensibles. " +
            "Souhaitez-vous continuer ?"
        )) {
            window.print();
        }
    });

    window.addEventListener("pagehide", clearAll);

    clearAll();
    app.hidden = false;
})();