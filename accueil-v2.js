(() => {
    "use strict";

    const input = document.getElementById("er-cancer-search");
    const results = document.getElementById("er-cancer-results");
    const status = document.getElementById("er-search-status");

    if (!input || !results || !status) return;

    const cancers = [
        ["Cancer du sein", "cancer-sein.html", "mammaire"],
        ["Cancer du col de l'utérus", "cancer-col-uterus.html", "hpv cervical"],
        ["Cancer de la prostate", "cancer-prostate.html", ""],
        ["Cancer colorectal", "cancer-colorectal.html", "colon rectum intestin"],
        ["Cancer du poumon", "cancer-poumon.html", "pulmonaire"],
        ["Cancer du foie", "cancer-foie.html", "hepatique"],
        ["Cancer de l'endomètre", "cancer-endometre.html", "uterus"],
        ["Cancer de l'estomac", "cancer-estomac.html", "gastrique"],
        ["Cancer de l'œsophage", "cancer-oesophage.html", "oesophage"],
        ["Cancer de l'ovaire", "cancer-ovaire.html", "ovaires"],
        ["Cancer du pancréas", "cancer-pancreas.html", ""],
        ["Cancer du rein", "cancer-rein.html", "renal"],
        ["Cancer du testicule", "cancer-testicule.html", ""],
        ["Cancer de la thyroïde", "cancer-thyroide.html", ""],
        ["Cancer de la vessie", "cancer-vessie.html", ""],
        ["Cancers de l'enfant", "cancers-enfant.html", "pediatrique"],
        ["Cancers ORL et de la bouche", "cancers-orl.html", "gorge pharynx larynx"],
        ["Cancers de la peau", "cancers-peau.html", "melanome carcinome"],
        ["Cancers rares", "cancers-rares.html", ""],
        ["Leucémies", "leucemies.html", "leucemie sang"],
        ["Lymphomes", "lymphomes.html", "lymphome"],
        ["Myélome multiple", "myelome.html", ""],
        ["Sarcomes", "sarcomes.html", "sarcome"],
        ["Tumeurs du cerveau", "tumeurs-cerveau.html", "cerebral"]
    ];

    const normalize = value => value
        .toLowerCase()
        .replace(/œ/g, "oe")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    function render() {
        const query = normalize(input.value);

        const filtered = query
            ? cancers.filter(item =>
                normalize(item[0] + " " + item[2]).includes(query)
              )
            : cancers.slice(0, 6);

        results.replaceChildren();

        if (filtered.length === 0) {
            status.textContent = "Aucune rubrique trouvée.";

            const message = document.createElement("p");
            message.textContent =
                "Essayez un autre terme ou consultez le catalogue complet.";

            results.appendChild(message);
            return;
        }

        filtered.forEach(item => {
            const link = document.createElement("a");
            link.className = "er-cancer-item";
            link.href = item[1];
            link.appendChild(document.createTextNode(item[0]));

            const arrow = document.createElement("span");
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";

            link.appendChild(arrow);
            results.appendChild(link);
        });

        status.textContent = query
            ? filtered.length + " rubrique(s) trouvée(s)."
            : "6 rubriques à découvrir sur 24.";
    }

    input.addEventListener("input", render);
    render();
})();