import { z } from "zod";

// ========== SECURITY PATTERNS ==========
const DANGEROUS_PATTERNS =
  /\b(<|>|script|javascript|eval|alert|confirm|prompt|sql|select|insert|update|delete|drop|union|exec|cmd|sh|bash|\$where|\$regex|onload|onclick|onerror|href\s*=|src\s*=|\.\.\/|%2e%2e|exec\(|\beval\b)\b/gi;

const CONTROL_CHARS = /[\x00-\x1F\x7F-\x9F]/g;

// ========== SANITIZATION ==========
const sanitizeString = (str: string): string => {
  if (typeof str !== "string") return "";
  return str
    .trim()
    .normalize("NFC")
    .replace(CONTROL_CHARS, "")
    .replace(/[<>"'&\\\/]/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

// ========== CORE VALIDATOR ==========
const secureString = (
  fieldName: string = "الحقل",
  minLength: number = 1,
  maxLength: number = 255
) => {
  return z
    .string({ required_error: `${fieldName} مطلوب` })
    .min(minLength, `${fieldName} يجب أن يحتوي على ${minLength} أحرف على الأقل`)
    .max(maxLength, `${fieldName} يجب ألا يزيد عن ${maxLength} حرفاً`)
    .transform(sanitizeString)
    .refine(
      (val: string) => !DANGEROUS_PATTERNS.test(val.toLowerCase()),
      `${fieldName} يحتوي على محتوى غير مسموح به`
    );
};

// ========== SPECIALIZED VALIDATORS ==========
const secureName = (minLength: number = 2, maxLength: number = 50) =>
  z
    .string({ required_error: "الاسم مطلوب" })
    .min(minLength, `يجب أن يحتوي الاسم على ${minLength} أحرف على الأقل`)
    .max(maxLength, `يجب ألا يزيد الاسم عن ${maxLength} حرفاً`)
    .transform(sanitizeString)
    .refine(
      (val: string) =>
        /^[\u0621-\u064Aa-zA-Z\s\u0660-\u0669\u06F0-\u06F90-9]+$/.test(val),
      "الاسم يجب أن يحتوي على حروف عربية أو إنجليزية فقط"
    )
    .refine(
      (val: string) => val.split(" ").length <= 6,
      "الاسم يحتوي على كلمات كثيرة جداً"
    )
    .refine(
      (val: string) => !/\s{2,}/.test(val),
      "الاسم لا يجب أن يحتوي على مسافات متتالية"
    )
    .refine(
      (val: string) => !DANGEROUS_PATTERNS.test(val.toLowerCase()),
      "الاسم يحتوي على محتوى غير مسموح به"
    );

const secureEgyptianPhone = () =>
  z
    .string({ required_error: "رقم الهاتف مطلوب" })
    .length(11, "رقم الهاتف يجب أن يكون 11 رقماً بالضبط")
    .transform(sanitizeString)
    .refine(
      (val: string) => /^01[0125][0-9]{8}$/.test(val),
      "رقم هاتف مصري غير صالح (مثال: 01126250155)"
    )
    .refine(
      (val: string) => /^[0-9]+$/.test(val),
      "رقم الهاتف يجب أن يحتوي على أرقام فقط"
    )
    .refine(
      (val: string) => !DANGEROUS_PATTERNS.test(val.toLowerCase()),
      "رقم الهاتف يحتوي على محتوى غير مسموح به"
    );

const securePassword = (minLength: number = 8, maxLength: number = 128) =>
  z
    .string({ required_error: "كلمة المرور مطلوبة" })
    .min(minLength, `كلمة المرور يجب أن تكون ${minLength} أحرف على الأقل`)
    .max(maxLength, `كلمة المرور يجب ألا تزيد عن ${maxLength} حرفاً`)
    .transform(sanitizeString)
    .refine(
      (val: string) =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]+$/.test(
          val
        ),
      "كلمة المرور يجب أن تحتوي على: حرف كبير، حرف صغير، رقم، ورمز خاص"
    )
    .refine(
      (val: string) => !/123456|password|qwerty|abc123|admin/gi.test(val),
      "كلمة المرور ضعيفة جداً"
    )
    .refine(
      (val: string) => !DANGEROUS_PATTERNS.test(val.toLowerCase()),
      "كلمة المرور تحتوي على محتوى غير مسموح به"
    );

// ========== FLEXIBLE VALIDATORS ==========
const basicSecureString = (
  fieldName: string = "الحقل",
  minLength: number = 1,
  maxLength: number = 255
) =>
  z
    .string({ required_error: `${fieldName} مطلوب` })
    .min(minLength, `${fieldName} يجب أن يحتوي على ${minLength} أحرف على الأقل`)
    .max(maxLength, `${fieldName} يجب ألا يزيد عن ${maxLength} حرفاً`)
    .transform(sanitizeString)
    .refine(
      (val: string) => !DANGEROUS_PATTERNS.test(val.toLowerCase()),
      `${fieldName} يحتوي على محتوى غير مسموح به`
    );

const secureText = (
  fieldName: string = "النص",
  minLength: number = 1,
  maxLength: number = 1000
) => basicSecureString(fieldName, minLength, maxLength);

export {
  secureString,
  secureName,
  secureEgyptianPhone,
  securePassword,
  basicSecureString,
  secureText,
  sanitizeString,
};
