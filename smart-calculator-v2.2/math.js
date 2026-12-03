
"use strict";

// ==========================================
// SMART CALCULATOR V2.3
// Mathematical Calculation Engine
// ==========================================

function evaluate(s) {
    if (typeof s !== "string") {
        throw new Error("Invalid input");
    }

    s = s
        .replace(/\s/g, "")
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    if (!s.length) {
        throw new Error("Enter a calculation");
    }

    if (s.length > 250) {
        throw new Error("Expression too long");
    }

    let i = 0;

    function validate(n) {
        if (Number.isNaN(n)) {
            throw new Error("Undefined result");
        }

        if (!Number.isFinite(n)) {
            throw new Error("Result out of range");
        }

        return n;
    }

    // Numbers, brackets and unary operators
    function atom() {
        if (s[i] === "+" || s[i] === "-") {
            let k = s[i++];
            return (k === "-" ? -1 : 1) * power();
        }

        if (s[i] === "(") {
            i++;

            let n = sum();

            if (s[i++] !== ")") {
                throw new Error("Invalid brackets");
            }

            return n;
        }

        let m = s.slice(i).match(
            /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i
        );

        if (!m) {
            throw new Error("Invalid expression");
        }

        i += m[0].length;

        return validate(Number(m[0]));
    }

    // Percentage and exponent
    function power() {
        let n = atom();

        while (s[i] === "%") {
            n /= 100;
            i++;
        }

        if (s[i] === "^") {
            i++;
            n = validate(n ** power());
        }

        return n;
    }

    // Multiplication and division
    function product() {
        let n = power();

        while (["*", "/"].includes(s[i])) {
            let k = s[i++];
            let v = power();

            if (k === "/") {

                // Special handling for 0 / 0
                if (n === 0 && v === 0) {
                    throw new Error("Undefined (0 ÷ 0)");
                }

                // Division by zero protection
                if (v === 0) {
                    throw new Error("Cannot divide by zero");
                }

                n = validate(n / v);

            } else {
                n = validate(n * v);
            }
        }

        return n;
    }

    // Addition and subtraction
    function sum() {
        let n = product();

        while (["+", "-"].includes(s[i])) {
            let k = s[i++];
            let v = product();

            n = validate(k === "+" ? n + v : n - v);
        }

        return n;
    }

    let n = sum();

    if (i !== s.length) {
        throw new Error("Invalid expression");
    }

    return validate(n);
}

// ==========================================
// RESULT FORMATTING
// ==========================================

const fmt = (n) => {
    if (!Number.isFinite(n)) {
        throw new Error("Invalid result");
    }

    return Number(n.toPrecision(12)).toString();
};

// ==========================================
// EMI CALCULATOR
// ==========================================

const emi = (p, r, n) => {
    if (
        ![p, r, n].every(Number.isFinite) ||
        p < 0 ||
        r < 0 ||
        n <= 0 ||
        !Number.isInteger(n)
    ) {
        throw new Error("Invalid loan details");
    }

    if (r === 0) {
        return p / n;
    }

    const monthlyRate = r / 1200;

    const denominator = -Math.expm1(
        -n * Math.log1p(monthlyRate)
    );

    const result = p * monthlyRate / denominator;

    if (!Number.isFinite(result)) {
        throw new Error("Invalid EMI result");
    }

    return result;
};

// ==========================================
// AGE AND DATE CALCULATOR
// ==========================================

function age(a, b) {

    function parseDate(value) {
        if (
            typeof value !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(value)
        ) {
            throw new Error("Invalid date");
        }

        const date = new Date(value + "T00:00:00Z");

        if (
            !Number.isFinite(+date) ||
            date.toISOString().slice(0, 10) !== value
        ) {
            throw new Error("Invalid date");
        }

        return date;
    }

    let x = parseDate(a);
    let y = parseDate(b);

    if (x > y) {
        throw new Error("Invalid date range");
    }

    let years = y.getUTCFullYear() - x.getUTCFullYear();

    function anniversary(n) {
        let year = x.getUTCFullYear() + n;
        let month = x.getUTCMonth();

        let lastDay = new Date(0);
        lastDay.setUTCFullYear(year, month + 1, 0);

        let day = Math.min(
            x.getUTCDate(),
            lastDay.getUTCDate()
        );

        let result = new Date(0);
        result.setUTCFullYear(year, month, day);

        return result;
    }

    if (anniversary(years) > y) {
        years--;
    }

    return [
        years,
        (y - x) / 86400000
    ];
}

// ==========================================
// NODE.JS TESTING SUPPORT
// ==========================================

if (typeof module !== "undefined") {
    module.exports = {
        evaluate,
        fmt,
        emi,
        age
    };
}
