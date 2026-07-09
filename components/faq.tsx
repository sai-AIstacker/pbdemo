"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

const faqs = [
  {
    question: "Where do you operate?",
    answer:
      "We serve clients across India, working on residential, commercial, real estate, industrial, and high-rise projects nationwide.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Timelines vary by project size and scope. During your consultation, we assess the site and share a clear schedule with defined milestones before work begins.",
  },
  {
    question: "Do you use eco-friendly and safe materials?",
    answer:
      "Yes. We use premium-grade, quality-tested materials and follow standardized processes to ensure safe, long-lasting, and environment-conscious application.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We provide end-to-end interior and exterior painting, waterproofing, and wall design solutions for residential, commercial, and industrial spaces.",
  },
  {
    question: "Do you work on existing buildings, not just new construction?",
    answer:
      "Yes. We handle both new construction and renovation projects, including repainting, waterproofing repairs, and surface restoration for existing structures.",
  },
  {
    question: "How do we get started with PaintBharat?",
    answer:
      "Simply reach out to us with your project details. Our team will schedule a site visit, share a customized plan, and guide you through every step from assessment to final finish.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 md:py-29">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">FAQ</p>
          <h2 className="text-6xl font-medium leading-[1.15] tracking-tight mb-6 text-balance lg:text-7xl">
            Questions & Answers
          </h2>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full py-6 flex items-start justify-between gap-6 text-left group"
              >
                <span className="text-lg font-medium text-foreground transition-colors group-hover:text-foreground/70">
                  {faq.question}
                </span>
                <Plus
                  className={`w-6 h-6 text-foreground flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-45" : "rotate-0"
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-muted-foreground leading-relaxed pb-6 pr-12">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
