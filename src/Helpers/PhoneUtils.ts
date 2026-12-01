// Códigos de área oficiales de 3 dígitos de Argentina (ENACOM)
// El único de 2 dígitos es '11'; el resto son de 4 dígitos.
const CODIGOS_AREA_3_DIGITOS = new Set([
    "220", "221", "223", "230", "236", "237", "249",
    "260", "261", "263", "264", "266", "280",
    "291", "294", "297", "298", "299",
    "336", "341", "342", "343", "345", "348",
    "351", "353", "358", "362", "364",
    "370", "376", "379", "380", "381", "383", "385", "387", "388",
]);

/**
 * Quita caracteres no numéricos y el 0 inicial (ej: 0343 -> 343, 011 -> 11)
 */
export const sanitizeAreaCode = (raw: string): string => {
    return raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, 4);
};

/**
 * Quita caracteres no numéricos y remueve el 15 inicial si completan 12 dígitos (ej: 3445 + 15458767 -> 458767)
 */
export const sanitizePhoneNumber = (raw: string, areaCode: string): string => {
    let val = raw.replace(/\D/g, "").slice(0, 10);
    if (val.startsWith("15") && areaCode.length + val.length === 12) {
        val = val.slice(2);
    }
    return val;
};

/**
 * Normaliza un número argentino completo a 10 dígitos nacionales (sin 54, sin 9, sin 0 inicial, sin 15).
 */
const normalizeNationalArgentina = (raw: string): string => {
    let num = raw.replace(/\D/g, "").replace(/^00+/, "");
    if (!num) return "";

    if (num.startsWith("54") && num.length >= 12) {
        num = num.slice(2);
    }
    if (num.startsWith("9") && num.length >= 11) {
        num = num.slice(1);
    }
    num = num.replace(/^0+/, "");

    if (num.length === 12) {
        if (num.startsWith("11") && num.slice(2, 4) === "15") {
            num = `11${num.slice(4)}`;
        } else if (CODIGOS_AREA_3_DIGITOS.has(num.slice(0, 3)) && num.slice(3, 5) === "15") {
            num = `${num.slice(0, 3)}${num.slice(5)}`;
        } else if (num.slice(4, 6) === "15") {
            num = `${num.slice(0, 4)}${num.slice(6)}`;
        }
    }

    return num;
};

/**
 * Devuelve { areaCode, phoneNumber } separados.
 * Usa `caracteristica` directamente si ya viene guardada, y hace fallback inteligente para registros legados.
 */
export const splitArgentinePhone = (
    caracteristica?: string | null,
    telefono?: string | null
): { areaCode: string; phoneNumber: string } => {
    const cleanCar = sanitizeAreaCode(caracteristica || "");
    const rawTel = (telefono || "").trim();
    const digitsTel = rawTel.replace(/\D/g, "");

    if (cleanCar) {
        const local =
            digitsTel.startsWith(cleanCar) && digitsTel.length >= 10
                ? digitsTel.slice(cleanCar.length)
                : digitsTel;
        return { areaCode: cleanCar, phoneNumber: sanitizePhoneNumber(local, cleanCar) };
    }

    if (!rawTel) {
        return { areaCode: "", phoneNumber: "" };
    }

    const national = normalizeNationalArgentina(rawTel);
    if (national.length === 10 && /^[123]/.test(national)) {
        if (national.startsWith("11")) {
            return { areaCode: "11", phoneNumber: national.slice(2) };
        }
        if (CODIGOS_AREA_3_DIGITOS.has(national.slice(0, 3))) {
            return { areaCode: national.slice(0, 3), phoneNumber: national.slice(3) };
        }
        return { areaCode: national.slice(0, 4), phoneNumber: national.slice(4) };
    }

    return { areaCode: "", phoneNumber: digitsTel };
};

/**
 * Combina característica + número en dígitos continuos (ej: "3445458767").
 */
export const combinePhoneDigits = (
    caracteristica?: string | null,
    telefono?: string | null
): string => {
    const { areaCode, phoneNumber } = splitArgentinePhone(caracteristica, telefono);
    return `${areaCode}${phoneNumber}`;
};

/**
 * Formatea el teléfono para mostrar al usuario (ej: "+54 3445 458767").
 */
export const formatPhoneDisplay = (
    caracteristica?: string | null,
    telefono?: string | null
): string => {
    const { areaCode, phoneNumber } = splitArgentinePhone(caracteristica, telefono);
    if (areaCode && phoneNumber) {
        return `+54 ${areaCode} ${phoneNumber}`;
    }
    return (telefono || "").trim();
};
