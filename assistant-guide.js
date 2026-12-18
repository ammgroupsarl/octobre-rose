(async function () {
    const status = document.getElementById("guide-status");
    const options = document.getElementById("guide-options");

    const allowed = {
        information: "/cancers.html",
        prevention: "/prevention.html",
        orientation: "/orientation.html",
        consultation: "/preparer-consultation.html",
        support: "/soutien.html"
    };

    const endpoints = [
        "https://api.ecorose.fr/api/v1/ai/guide",
        "https://octobre-rose-production.up.railway.app/api/v1/ai/guide"
    ];

    for (const endpoint of endpoints) {
        try {
            const response = await fetch(endpoint, {
                credentials: "omit",
                redirect: "error",
                cache: "no-store",
                signal: AbortSignal.timeout(5000)
            });

            if (!response.ok) continue;

            const data = await response.json();

            if (data.mode !== "guided-navigation" ||
                data.acceptsPatientData !== false ||
                data.generativeAiEnabled !== false ||
                !Array.isArray(data.options)) continue;

            const fragment = document.createDocumentFragment();
            const seen = new Set();

            for (const item of data.options) {
                if (!Object.hasOwn(allowed, item.id)) continue;
                if (allowed[item.id] !== item.url) continue;
                if (seen.has(item.id)) continue;

                const link = document.createElement("a");

                link.href = allowed[item.id];
                link.textContent = item.label;

                fragment.appendChild(link);
                seen.add(item.id);
            }

            if (seen.size !== 5) continue;

            options.replaceChildren(fragment);
            status.textContent = "Service ecorose connecte.";
            return;
        } catch (error) {}
    }

    status.textContent =
        "Mode hors ligne. Les ressources restent accessibles.";
})();