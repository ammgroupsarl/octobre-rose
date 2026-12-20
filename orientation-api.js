"use strict";

(() => {
    // Public read-only API. No input or personal data is sent to the backend.
    const endpoints = [
        "https://api.ecorose.fr/api/v1/ai/orientation",
        "https://octobre-rose-production.up.railway.app/api/v1/ai/orientation"
    ];
    let pending;

    const isText = value => typeof value === "string" && value.trim().length > 0;
    const validId = value => isText(value) || Number.isSafeInteger(value);
    function validate(data) {
        if (!data || data.service !== "ecorose-ai" ||
            data.mode !== "verified-orientation" || data.databaseConnected !== true ||
            data.acceptsPatientData !== false || data.generativeAiEnabled !== false ||
            data.medicalAdvice !== false || !Array.isArray(data.catalogue) ||
            !Array.isArray(data.orientations)) {
            throw new Error("Invalid orientation contract");
        }
        const ids = new Set();
        for (const item of data.catalogue) {
            if (!item || !isText(item.id) || !isText(item.name) ||
                !isText(item.category) || ids.has(item.id)) {
                throw new Error("Invalid service");
            }
            ids.add(item.id);
        }
        for (const item of data.orientations) {
            if (!item || !validId(item.facility_id) || !isText(item.facility_name) ||
                !isText(item.service_id) || !ids.has(item.service_id) ||
                !isText(item.service_name) || !isText(item.service_category)) {
                throw new Error("Invalid public orientation");
            }
        }
        return data;
    }

    async function request() {
        for (const endpoint of endpoints) {
            try {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 5000);
                try {
                    const response = await fetch(endpoint, {
                        credentials: "omit", cache: "no-store",
                        redirect: "error", signal: controller.signal
                    });
                    if (!response.ok) continue;
                    return validate(await response.json());
                } finally {
                    clearTimeout(timer);
                }
            } catch (_) {
                // Continue to the public Railway domain if custom DNS is unavailable.
            }
        }
        throw new Error("Catalogue indisponible");
    }

    function load() {
        if (!pending) {
            pending = request().catch(error => {
                pending = undefined;
                throw error;
            });
        }
        return pending;
    }

    function toStructures(data) {
        const byId = new Map();
        for (const item of data.orientations) {
            const id = String(item.facility_id);
            if (!byId.has(id)) {
                byId.set(id, {
                    id, name: item.facility_name,
                    type: String(item.facility_type || "other").toLowerCase(),
                    location: {
                        city: item.city || "", commune: item.commune || "",
                        address: item.address || "", province: item.province || ""
                    },
                    publicationStatus: "published",
                    verification: { level: "confirmed" },
                    services: [], sources: [], contacts: {}, partnership: {},
                    fromVerifiedApi: true
                });
            }
            const facility = byId.get(id);
            if (!facility.services.some(s => s.id === item.service_id)) {
                facility.services.push({
                    id: item.service_id, name: item.service_name,
                    category: item.service_category, verification: "confirmed"
                });
            }
            if (isText(item.source_url) &&
                !facility.sources.some(s => s.url === item.source_url)) {
                facility.sources.push({ name: "Source documentaire", url: item.source_url });
            }
        }
        return [...byId.values()];
    }

    function addCatalogue(select, catalogue) {
        const existing = new Set(Array.from(select.options, o => o.value));
        const options = [...catalogue].sort((a, b) => a.name.localeCompare(b.name, "fr"));
        for (const service of options) {
            if (existing.has(service.id)) continue;
            const option = document.createElement("option");
            option.value = service.id;
            option.textContent = service.name;
            select.append(option);
            existing.add(service.id);
        }
    }

    window.EcoroseOrientation = Object.freeze({ load, toStructures, addCatalogue });

    const status = document.querySelector("[data-ecorose-orientation-status]");
    if (!status) return;
    load().then(data => {
        const select = document.getElementById("er-care-service");
        if (select) addCatalogue(select, data.catalogue);
        const count = data.catalogue.length;
        status.textContent = count + " prestations au catalogue. " +
            (data.orientations.length === 0
                ? "Aucune structure approuvée n'est publiée pour le moment."
                : "Consultez l'annuaire des structures et services vérifiés.");
    }).catch(() => {
        status.textContent = "Catalogue temporairement indisponible. Réessayez plus tard.";
    });
})();
