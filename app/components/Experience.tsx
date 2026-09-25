"use client";

import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";

const EXPERIENCE = [
  {
    title: "Full Stack Developer",
    company: "InvoiceComply",
    period: "June 2026 – Present",
    description: [
      "AI Support Agent on LangGraph for Zoho Desk, with human approval gates",
      "Shipped 2 MCP servers so agents call live product APIs",
      "GST invoice and credit-note compliance across FastAPI and Next.js",
      "SAP PO locks so active invoices can't get bad financial edits",
    ],
  },
  {
    title: "Implementation Engineer",
    company: "Zenius-IT Services Pvt Ltd",
    period: "June 2024 – June 2026",
    description: [
      "Voice AI receptionist for appointments and patient queries",
      "Sub-second RAG IVR with transfer-to-queue and human handoff",
      "Live call pipeline: Faster-Whisper, WebSockets, and Kafka summaries",
      "React call-center UI for transcripts, analytics, and agent tracking",
    ],
  },
];

export default function Experience() {
  return (
    <section className="py-24" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <SectionHeader
          eyebrow="Career"
          title="Work"
          accent="Experience"
          description="The short version of what I built in production."
        />

        <div className="space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <article key={index} className="relative pl-4 md:pl-0">
              <div className="md:grid md:grid-cols-4 md:gap-8 items-baseline">
                <p className="mb-4 md:mb-0 text-sm text-white/50 font-medium">
                  <time>{exp.period}</time>
                </p>
                <div className="md:col-span-3">
                  <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
                  <div className="text-white/60 mb-6">{exp.company}</div>
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-white/70 leading-relaxed flex items-start gap-3">
                        <span className="text-white/30 mt-2 text-[10px]">■</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
