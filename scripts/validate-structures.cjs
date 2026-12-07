"use strict";

const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");

const catalog = JSON.parse(
    fs.readFileSync(
        path.join(root, "data/structures-sante.json"),
        "utf8"
    )
);

const schema = JSON.parse(
    fs.readFileSync(
        path.join(root, "data/structures-sante.schema.json"),
        "utf8"
    )
);

assert.equal(catalog.schemaVersion, "1.0.0");
assert.equal(catalog.project, "EchoRose");
assert.ok(Array.isArray(catalog.structures));

const ids = new Set();
const names = new Set();

const levels = [
    "identified",
    "documented",
    "confirmed"
];

const types = schema.$defs.structure.properties.type.enum;

const serviceCategories =
    schema.$defs.structure.properties.services
        .items.properties.category.enum;

const partnershipStatuses =
    schema.$defs.structure.properties.partnership
        .properties.status.enum;

const publicationStatuses =
    schema.$defs.structure.properties
        .publicationStatus.enum;

const stats = {
    total: 0,
    identified: 0,
    documented: 0,
    confirmed: 0,
    partners: 0,
    published: 0,
    services: 0,
    coordinates: 0
};

function normalize(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

function validDate(value) {
    if (typeof value !== "string") return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

    const date = new Date(value + "T00:00:00Z");

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

function validSource(value) {
    try {
        return new URL(value).protocol === "https:";
    } catch {
        return false;
    }
}

for (const s of catalog.structures) {

    for (const field of schema.$defs.structure.required) {
        assert.ok(
            Object.hasOwn(s, field),
            `${s.id}: champ absent ${field}`
        );
    }

    assert.match(
        s.id,
        /^[a-z0-9]+(-[a-z0-9]+)*$/
    );

    assert.ok(!ids.has(s.id), `ID duplique : ${s.id}`);
    ids.add(s.id);

    assert.ok(typeof s.name === "string");
    assert.ok(s.name.trim().length >= 2);

    const nameKey =
        normalize(s.name) + "|" +
        normalize(s.location.city);

    assert.ok(
        !names.has(nameKey),
        `Nom duplique : ${s.name}`
    );

    names.add(nameKey);

    assert.ok(types.includes(s.type));
    assert.ok(levels.includes(s.verification.level));

    assert.ok(s.location.country);
    assert.ok(s.location.province);
    assert.ok(s.location.city);

    assert.ok(validDate(s.verification.recordedAt));

    assert.ok(
        Array.isArray(s.sources) &&
        s.sources.length > 0
    );

    for (const source of s.sources) {
        assert.ok(source.name);
        assert.ok(validSource(source.url));
        assert.ok(Array.isArray(source.fields));
        assert.ok(source.fields.length > 0);
        assert.ok(validDate(source.recordedAt));
    }

    for (const field of [
        "services",
        "appointmentMethods",
        "paymentMethods",
        "insurance"
    ]) {
        assert.ok(
            Array.isArray(s[field]),
            `${s.id}: ${field} doit etre un tableau`
        );
    }

    const serviceIds = new Set();

    for (const service of s.services) {

        assert.ok(service.id);
        assert.ok(service.name);

        assert.ok(!serviceIds.has(service.id));
        serviceIds.add(service.id);

        assert.ok(
            serviceCategories.includes(service.category)
        );

        assert.ok(
            levels.includes(service.verification)
        );

        assert.ok(validSource(service.source));

        assert.ok(
            s.sources.some(x => x.url === service.source),
            `${s.id}: source de service non repertoriee`
        );

        if (service.verification === "confirmed") {
            assert.ok(validDate(service.confirmedAt));
        }

        stats.services++;
    }

    if (s.coordinates !== null) {

        const { latitude, longitude } = s.coordinates;

        assert.ok(Number.isFinite(latitude));
        assert.ok(Number.isFinite(longitude));
        assert.ok(latitude >= -90 && latitude <= 90);
        assert.ok(longitude >= -180 && longitude <= 180);

        stats.coordinates++;
    }

    if (s.verification.level === "confirmed") {
        assert.ok(validDate(s.verification.confirmedAt));
    }

    assert.ok(
        partnershipStatuses.includes(s.partnership.status)
    );

    if (s.partnership.status === "active") {
        assert.ok(validDate(s.partnership.since));
        stats.partners++;
    }

    assert.ok(
        publicationStatuses.includes(s.publicationStatus)
    );

    if (s.publicationStatus === "published") {

        assert.notEqual(
            s.verification.level,
            "identified",
            `${s.id}: verification insuffisante`
        );

        stats.published++;
    }

    stats.total++;
    stats[s.verification.level]++;

    console.log(
        `[OK] ${s.id} | ${s.verification.level} | ` +
        s.publicationStatus
    );
}

console.log("\n===== STATISTIQUES =====");

console.table(stats);

console.log(
    "\n[OK] Controle d'integrite du catalogue termine."
);