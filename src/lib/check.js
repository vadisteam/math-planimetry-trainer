
"use strict";

export function parseAnswer(input) {
  if (input === null || input === undefined) {
    return NaN;
  }

  const normalized = String(input)
    .trim()
    .replace(/\s+/g, "")
    .replace(",", ".");

  if (normalized === "") {
    return NaN;
  }

  const value = Number(normalized);

  return Number.isFinite(value) ? value : NaN;
}

function checkNumeric(input, expected, tolerance = 0.01) {
  const value = parseAnswer(input);

  if (Number.isNaN(value)) {
    return { ok: false, reason: "not-a-number" };
  }

  if (
    !Number.isFinite(expected) ||
    !Number.isFinite(tolerance) ||
    tolerance < 0
  ) {
    return { ok: false, reason: "invalid-expected" };
  }

  const limit = expected === 0
    ? tolerance
    : Math.abs(expected) * tolerance;

  const precision =
    Number.EPSILON *
    Math.max(1, Math.abs(value), Math.abs(expected)) * 4;

  const ok = Math.abs(value - expected) <= limit + precision;

  return {
    ok,
    reason: ok ? "correct" : "wrong",
    value
  };
}

function checkText(input, expected) {
  const norm = (value) => String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  const ok = norm(input) === norm(expected);

  return {
    ok,
    reason: ok ? "correct" : "wrong"
  };
}

function parsePoint(input) {
  if (input === null || input === undefined) {
    return null;
  }

  const normalized = String(input)
    .trim()
    .replace(/[()]/g, "");

  let parts;

  if (normalized.includes(";")) {
    parts = normalized.split(";");
  } else {
    parts = normalized.split(/,\s+/);
  }

  if (parts.length !== 2) {
    return null;
  }

  const x = parseAnswer(parts[0]);
  const y = parseAnswer(parts[1]);

  if (Number.isNaN(x) || Number.isNaN(y)) {
    return null;
  }

  return { x, y };
}

function checkPoint(input, x, y, eps = 0.01) {
  const point = parsePoint(input);

  if (point === null) {
    return {
      ok: false,
      reason: "invalid-point"
    };
  }

  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(eps) ||
    eps < 0
  ) {
    return {
      ok: false,
      reason: "invalid-expected"
    };
  }

  const ok =
    Math.abs(point.x - x) <= eps &&
    Math.abs(point.y - y) <= eps;

  return {
    ok,
    reason: ok ? "correct" : "wrong",
    value: point
  };
}

export {
  checkNumeric,
  checkText,
  parsePoint,
  checkPoint
};