"use strict";

(() => {

    const $ = id => document.getElementById(id);

    const typeLabels = {
        hospital: "Hôpital",
        university_hospital: "Hôpital universitaire",
        clinic: "Clinique",
        polyclinic: "Polyclinique",
        medical_center: "Centre médical",
        laboratory: "Laboratoire",
        imaging_center: "Centre d'imagerie",
        association: "Association",
        other: "Autre"
    };

    const serviceLabels = {
        consultation: "Consultation",
        laboratory: "Laboratoire",
        diagnosis: "Diagnostic",
        treatment: "Traitement",
        imaging: "Imagerie médicale",
        oncology: "Oncologie",
        screening: "Dépistage",
        support: "Accompagnement",
        other: "Autre"
    };

    const levelLabels = {
        identified: "Identifié",
        documented: "Documenté",
        confirmed: "Confirmé"
    };

    const levelRank = {
        identified: 1,
        documented: 2,
        confirmed: 3
    };

    const normalize = value =>
        String(value ?? "")
            .toLowerCase()
            .replace(/œ/g, "oe")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    const localPreview =
        location.hostname === "127.0.0.1" ||
        location.hostname === "localhost" ||
        location.hostname === "[::1]";

    const controls = {
        query: $("er-dir-query"),
        city: $("er-dir-city"),
        commune: $("er-dir-commune"),
        type: $("er-dir-type"),
        service: $("er-dir-service"),
        level: $("er-dir-level"),
        sort: $("er-dir-sort")
    };

    let structures = [];

    function element(tag, text, className) {

        const node = document.createElement(tag);

        if (text !== undefined) {
            node.textContent = text;
        }

        if (className) {
            node.className = className;
        }

        return node;
    }

    function unique(values) {
        return [...new Set(values.filter(Boolean))];
    }

    function populate(select, values, labels = {}) {

        const sorted = unique(values).sort((a, b) =>
            (labels[a] || a).localeCompare(
                labels[b] || b, "fr"
            )
        );

        for (const value of sorted) {
            const option = element(
                "option", labels[value] || value
            );

            option.value = value;
            select.append(option);
        }
    }

    function visibleServices(structure) {

        return structure.services.filter(service =>
            service.verification === "documented" ||
            service.verification === "confirmed"
        );
    }

    function matches(structure) {

        const services = visibleServices(structure);

        const haystack = normalize([
            structure.name,
            typeLabels[structure.type],
            structure.description,
            structure.location.city,
            structure.location.commune,
            structure.location.address,
            ...services.map(service => service.name),
            ...services.map(service =>
                serviceLabels[service.category]
            )
        ].join(" "));

        const terms = normalize(controls.query.value)
            .split(/\s+/)
            .filter(Boolean);

        return terms.every(term => haystack.includes(term)) &&

            (!controls.city.value ||
                structure.location.city === controls.city.value) &&

            (!controls.commune.value ||
                structure.location.commune === controls.commune.value) &&

            (!controls.type.value ||
                structure.type === controls.type.value) &&

            (!controls.service.value ||
                services.some(service =>
                    service.category === controls.service.value ||
                    service.id === controls.service.value
                )) &&

            (!controls.level.value ||
                structure.verification.level === controls.level.value);
    }

    function safeSource(url) {
        try {
            const parsed = new URL(url);
            return parsed.protocol === "https:"
                ? parsed.href
                : null;
        } catch {
            return null;
        }
    }

    function renderCard(structure) {

        const card = element(
            "article", undefined,
            "er-card er-directory-card"
        );

        const status = element(
            "span",
            levelLabels[structure.verification.level] ||
                "À vérifier",
            "er-directory-status"
        );

        status.dataset.level =
            structure.verification.level;

        card.append(
            status,
            element("h3", structure.name),
            element("p",
                typeLabels[structure.type] || "Structure médicale"
            )
        );

        const address = [
            structure.location.address,
            structure.location.commune,
            structure.location.city,
            structure.location.province
        ].filter(Boolean).join(" · ");

        card.append(element("p", address));

        const services = visibleServices(structure);

        card.append(element(
            "p",
            services.length
                ? services.map(s => s.name).join(" · ")
                : "Services non documentés dans notre catalogue."
        ));

        if (structure.description) {
            card.append(element("p", structure.description));
        }

        if (structure.publicationStatus === "draft") {
            card.append(element(
                "p",
                "Brouillon — informations à confirmer",
                "er-directory-draft"
            ));
        }

        card.append(element(
            "p",
            structure.contacts.phone
                ? "Téléphone recensé : " + structure.contacts.phone
                : "Téléphone non renseigné."
        ));

        card.append(element(
            "p",
            structure.fromVerifiedApi
                ? "Partenariat : non renseigné dans le référentiel public."
                : structure.partnership.status === "active"
                    ? "Partenaire ecorose"
                    : "Aucun partenariat actif déclaré."
        ));

        const details = element("details");

        details.append(element(
            "summary",
            "Sources et informations complémentaires"
        ));

        if (structure.fromVerifiedApi) {
            details.append(element("p", "Publication autorisée dans le référentiel public."));
        } else {
            details.append(element("p", "Dernier recensement : " + structure.verification.recordedAt));
            details.append(element("p", structure.verification.confirmedAt
                ? "Confirmation directe : " + structure.verification.confirmedAt
                : "Confirmation directe en attente."));
        }

        const list = element("ul");

        for (const source of structure.sources) {

            const item = element("li");
            const url = safeSource(source.url);

            if (url) {

                const link = element("a", source.name);
                link.href = url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                item.append(link);

            } else {

                item.textContent = source.name;
            }

            list.append(item);
        }

        details.append(list);

        card.append(details);

        return card;
    }

    function render() {

        const results = structures
            .filter(matches)
            .sort((a, b) => {

                if (controls.sort.value === "verification") {

                    const difference =
                        levelRank[b.verification.level] -
                        levelRank[a.verification.level];

                    if (difference) return difference;
                }

                return a.name.localeCompare(b.name, "fr");
            });

        const container = $("er-dir-results");

        container.replaceChildren(
            ...results.map(renderCard)
        );

        container.setAttribute("aria-busy", "false");

        $("er-dir-count").textContent =
            `${results.length} établissement` +
            (results.length === 1 ? "" : "s");

        $("er-dir-empty").hidden = results.length !== 0;

        if (structures.length === 0) {

            $("er-dir-empty-title").textContent =
                "Annuaire en cours de constitution";

            $("er-dir-empty-text").textContent =
                "Aucune fiche approuvée n'est disponible actuellement.";

        } else {

            $("er-dir-empty-title").textContent =
                "Aucun résultat correspondant";

            $("er-dir-empty-text").textContent =
                "Modifiez vos critères ou réinitialisez les filtres.";
        }
    }

    function applyUrlFilters() {

        const params = new URLSearchParams(location.search);

        const query = params.get("q");

        if (query) {
            controls.query.value = query.slice(0, 150);
        }

        for (const key of ["city", "commune", "type", "service", "level"]) {

            const value = params.get(key);

            if (value && [...controls[key].options]
                .some(option => option.value === value)) {

                controls[key].value = value;
            }
        }
    }

    async function initialize() {

        try {

            if (location.protocol === "file:") {
                throw new Error(
                    "Ouvrez cette page depuis le serveur HTTP local."
                );
            }

            let catalogue = [];
            if (localPreview) {
                // Preserve the existing local-only preview.
                const response = await fetch("data/structures-sante.json", { cache: "no-store" });
                if (!response.ok) throw new Error("Catalogue local indisponible.");
                const catalog = await response.json();
                if (!Array.isArray(catalog.structures)) throw new Error("Catalogue incorrect.");
                structures = catalog.structures.filter(s =>
                    s.publicationStatus === "published" || s.publicationStatus === "draft");
            } else {
                // Production never falls back to draft or static facility records.
                const data = await window.EcoroseOrientation.load();
                catalogue = data.catalogue;
                structures = window.EcoroseOrientation.toStructures(data);
            }

            $("er-preview-notice").hidden = !localPreview;

            populate(controls.city,
                structures.map(s => s.location.city));

            populate(controls.commune,
                structures.map(s => s.location.commune));

            populate(controls.type,
                structures.map(s => s.type),
                typeLabels);

            populate(controls.service,
                structures.flatMap(s =>
                    visibleServices(s).map(v => v.category)
                ),
                serviceLabels);

            if (!localPreview) {
                window.EcoroseOrientation.addCatalogue(controls.service, catalogue);
            }

            applyUrlFilters();

            $("er-directory-form").addEventListener(
                "submit", event => event.preventDefault()
            );

            controls.query.addEventListener("input", render);

            for (const key of [
                "city", "commune", "type",
                "service", "level", "sort"
            ]) {
                controls[key].addEventListener("change", render);
            }

            $("er-dir-reset").addEventListener("click", () => {

                $("er-directory-form").reset();

                controls.sort.value = "name";

                render();
            });

            render();

        } catch (error) {

            $("er-dir-results")
                .setAttribute("aria-busy", "false");

            $("er-dir-count").textContent =
                "Annuaire indisponible";

            const message = $("er-dir-error");

            message.textContent =
                location.protocol === "file:"
                    ? error.message
                    : "Le catalogue n'est pas disponible actuellement.";

            message.hidden = false;
        }
    }

    initialize();

})();