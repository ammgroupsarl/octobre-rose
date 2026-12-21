(function () {
    if (!window.HTMLDialogElement ||
        document.getElementById("eco-ai-dialog")) return;

    const trigger = document.createElement("a");
    trigger.className = "eco-ai-trigger";
    trigger.href = "assistant.html";
    trigger.textContent = "Assistant ecorose";
    trigger.setAttribute("aria-haspopup", "dialog");

    const dialog = document.createElement("dialog");
    dialog.id = "eco-ai-dialog";
    dialog.setAttribute("aria-labelledby", "eco-ai-title");

    const header = document.createElement("div");
    header.className = "eco-ai-header";

    const title = document.createElement("strong");
    title.id = "eco-ai-title";
    title.textContent = "Assistant ecorose";

    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Fermer";

    const frame = document.createElement("iframe");
    frame.title = "Assistant ecorose";

    header.append(title, close);
    dialog.append(header, frame);

    document.body.append(trigger, dialog);

    let previousFocus = null;

    // The host page only supplies a fixed public topic identifier.
    const pageTopics = Object.freeze({
        "cancer-sein.html": "M01",
        "cancer-col-uterus.html": "M02",
        "cancer-colorectal.html": "M03",
        "cancer-prostate.html": "M04",
        "cancer-poumon.html": "M05",
        "antecedents-familiaux.html": "M06",
        "soutien.html": "M07"
    });
    const page = window.location.pathname.split("/").pop();
    const initialTopic = Object.hasOwn(pageTopics, page) ? pageTopics[page] : null;

    document.addEventListener("click", function (event) {
        const link = event.target.closest('a[href="assistant.html"]');

        if (!link ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey) return;

        event.preventDefault();

        previousFocus = link;

        if (!frame.hasAttribute("src")) {
            frame.src = initialTopic ? "assistant.html?topic=" + initialTopic : "assistant.html";
        }

        if (!dialog.open) dialog.showModal();

        close.focus();
    });

    close.addEventListener("click", function () {
        dialog.close();
    });

    dialog.addEventListener("close", function () {
        if (previousFocus) previousFocus.focus();
    });
})();