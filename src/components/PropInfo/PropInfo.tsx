/** PropInfo copy — edit these strings. */
const propInfo = {
  title: "پراپ تریدینگ چیست؟",
  description:
    "پراپ تریدینگ یعنی به‌جای استفاده از سرمایه شخصی، با سرمایه یک شرکت معامله کنید.اگر مهارت و مدیریت ریسک مناسبی داشته باشید، می‌توانید پس از موفقیت در ارزیابی، به سرمایه واقعی دسترسی پیدا کنید و بخشی از سود معاملات را دریافت کنید.",
  cards: [
    {
      number: "1",
      title: "انتخاب چالش",
      description:
        "با توجه به سرمایه موردنیاز و سبک معاملاتی‌تان، یکی از چالش‌ها را انتخاب کنید و مهارت خود را در شرایط واقعی بازار بسنجید.",
    },
    {
      number: "2",
      title: "پاس کردن چالش",
      description:
        "با مدیریت ریسک و رعایت قوانین حساب، به تارگت سود تعیین‌شده برسید و مراحل ارزیابی را با موفقیت پشت سر بگذارید.",
    },
    {
      number: "3",
      title: "برداشت سود",
      description:
        "پس از موفقیت در چالش، حساب ریل در اختیار شما قرار می‌گیرد. معامله کنید، عملکرد خود را حفظ کنید و سهم خود از سود معاملات را دریافت کنید.",
    },
  ],
};

export function PropInfo() {
  return (
    <section
      id="prop-info"
      dir="rtl"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5.5 py-0 lg:py-8"
    >
      {/* Header */}
      <div className="max-w-2xl text-right">
        <h2 className="text-2xl font-extrabold tracking-tight text-title sm:text-xl">
          {propInfo.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted text-[13px] sm:text-md">
          {propInfo.description}
        </p>
      </div>

      {/* 3 cards */}
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {propInfo.cards.map((card) => (
          <div
            key={card.number}
            className="flex h-28 flex-col justify-center rounded-2xl border border-white/10 bg-[#0e0e0e] p-3 text-right transition-colors hover:border-gold/40"
          >
            {/* Number + title */}
            <div className="flex items-center gap-2">
              <span className="flex size-6 font-(family-name:--font-yekan-bakh) flex-none items-center justify-center rounded-md bg-[rgba(185,162,120,0.1)] text-sm font-bold text-gold">
                {card.number}
              </span>
              <h3 className="font-yekan text-[13px] font-semibold text-title">
                {card.title}
              </h3>
            </div>
            {/* Indent past number badge (size-6 + gap-2) so it sits under the title */}
            <p className="mt-2 ps-8 font-yekan text-[12px] leading-relaxed text-muted">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
