"use client";
import { useState } from "react";
import type { FaqRecord } from "@/types/pocketbase";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface FAQProps {
  faqs: FaqRecord[];
}

// A client component: it remembers which question is open
export default function FAQ({ faqs }: FAQProps) {
  // Index of the open question, or null when all are closed
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div id="pogosta-vprasanja">
      <GeneralContainer>
        <div className="mx-auto max-w-4xl lg:max-w-none">
          <p className="text-base/7 font-semibold text-brand mb-[0.8rem]">
            kaj moramo vedeti pred tetoviranjem?
          </p>
          <MainHeading>Pogosta vprašanja</MainHeading>
          <dl className="mt-16 divide-y divide-gray-900/10 grid lg:grid-cols-2 gap-y-0 gap-x-12">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="py-2 first:pt-0 last:pb-0 mt-4">
                <dt>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between text-left text-gray-900 cursor-pointer"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={activeIndex === index}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <span className="text-base/7 font-semibold cursor-pointer">
                      {faq.question}
                    </span>
                    <span className="ml-6 flex h-7 items-center">
                      <svg
                        className={`size-6 transform transition-transform ${
                          activeIndex === index ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v12m6-6H6"
                        />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${faq.id}`}
                  inert={activeIndex !== index}
                  // The grid row grows from 0fr (no height) to 1fr (the
                  // answer's full height), so long answers are never cut off
                  className={`mt-2 pr-12 grid transition-all duration-300 ${
                    activeIndex === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-base/7 text-gray-600">{faq.answer}</p>
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </GeneralContainer>
    </div>
  );
}
