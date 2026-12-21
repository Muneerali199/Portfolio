import React from "react";
import { faqs } from "@/app/faq";

// Plain HTML details/summary: no JS, fast, and easy for crawlers to read.
const Faq = () => {
  return (
    <section
      className="py-12 w-full max-w-3xl mx-auto"
      aria-labelledby="faq-heading"
    >
      <h2
        id="faq-heading"
        className="text-accent font-semibold text-2xl sm:text-3xl text-center mb-8 capitalize"
      >
        Frequently asked questions
      </h2>
      <div className="space-y-4">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl bg-background/30 border border-accent/30 border-solid p-4 sm:p-5"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-foreground">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="text-accent text-xl leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 font-light text-xs sm:text-sm md:text-base text-foreground/80 leading-relaxed">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
