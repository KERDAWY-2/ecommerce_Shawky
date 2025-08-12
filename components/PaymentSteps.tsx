/* PaymentSteps – unified WhatsApp + Instapay instructions */
export default function PaymentSteps() {
  return (
    <div className="space-y-2 leading-relaxed text-gray-800 text-sm">
      <p>
        1- تواصل عبر <span className="font-semibold">واتساب</span> على
        الرقم&nbsp;
        <span
          dir="ltr"
          className="font-mono bg-white px-1 py-0.5 rounded border"
        >
          +20 11 1111 9528
        </span>
      </p>

      <p>
        2- بعد التأكيد، حوِّل المبلغ عبر&nbsp;
        <span className="font-semibold">إنستاباي</span> إلى&nbsp;
        <span
          dir="ltr"
          className="font-mono bg-white px-1 py-0.5 rounded border"
        >
          +20 11 1492 2582
        </span>
      </p>
    </div>
  );
}
