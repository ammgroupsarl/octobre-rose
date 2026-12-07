"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = fs.realpathSync(
    path.resolve(__dirname, "..")
);

const host = "127.0.0.1";
const port = 8080;

const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".mp4": "video/mp4",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".pdf": "application/pdf"
};

const server = http.createServer((req, res) => {

    function fail(status, message) {
        res.writeHead(status, {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
        });
        res.end(message);
    }

    if (!["GET", "HEAD"].includes(req.method)) {
        return fail(405, "Method not allowed");
    }

    if (req.headers.host !== `${host}:${port}` &&
        req.headers.host !== `localhost:${port}`) {
        return fail(403, "Forbidden host");
    }

    try {

        const url = new URL(req.url, `http://${host}:${port}`);

        let pathname = decodeURIComponent(url.pathname);

        if (pathname === "/") pathname = "/index.html";

        const segments = pathname.split("/").filter(Boolean);

        if (segments.some(segment =>
            segment.startsWith(".") ||
            segment.includes("\\") ||
            segment.includes(":")
        )) {
            return fail(403, "Forbidden path");
        }

        const file = path.resolve(root, "." + pathname);

        const relative = path.relative(root, file);

        if (relative.startsWith("..") ||
            path.isAbsolute(relative)) {
            return fail(403, "Forbidden path");
        }

        const extension = path.extname(file).toLowerCase();

        if (!Object.hasOwn(mime, extension)) {
            return fail(403, "Forbidden file type");
        }

        if (!fs.existsSync(file)) {
            return fail(404, "File not found");
        }

        const realFile = fs.realpathSync(file);

        const realRelative = path.relative(root, realFile);

        if (realRelative.startsWith("..") ||
            path.isAbsolute(realRelative) ||
            realRelative.split(path.sep)
                .some(segment => segment.startsWith("."))) {

            return fail(403, "Forbidden path");
        }

        const stat = fs.statSync(realFile);

        if (!stat.isFile()) {
            return fail(404, "File not found");
        }

        res.writeHead(200, {
            "Content-Type": mime[extension],
            "Content-Length": stat.size,
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Robots-Tag": "noindex, nofollow",
            "Referrer-Policy": "no-referrer"
        });

        if (req.method === "HEAD") {
            return res.end();
        }

        const stream = fs.createReadStream(realFile);

        stream.on("error", () => res.destroy());

        stream.pipe(res);

    } catch {
        fail(400, "Bad request");
    }
});

server.on("error", error => {
    console.error(error.message);
    process.exitCode = 1;
});

server.listen(port, host, () => {
    console.log("ECHOROSE - SERVEUR LOCAL");
    console.log(`http://${host}:${port}/`);
    console.log(`http://${host}:${port}/annuaire.html`);
    console.log("CTRL+C pour arreter le serveur.");
});