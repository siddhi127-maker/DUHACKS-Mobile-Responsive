import { memo } from "react";
import { FAQ_ITEMS } from "@/data/raceData";

export const FaqSection = memo(function FaqSection() {
  return (
    <section id="faq" className="dk">
      <div className="in">
        <span className="tag m">Pit wall Q&amp;A</span>
        <h2 className="d section-h2 faq-h2">FAQ</h2>
        {FAQ_ITEMS.map((item, idx) => (
          <details
            key={item.question}
            open={item.defaultOpen}
            className={idx === FAQ_ITEMS.length - 1 ? "faq-last" : undefined}
          >
            <summary>
              <span>{item.question}</span>
            </summary>
            <p className="faq-answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
});
