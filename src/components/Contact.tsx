"use client";

import { useState } from "react";
import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";
import { profile } from "@/data/profile";
import { CopyButton } from "./CopyButton";

const { contact } = content;

export function Contact({ locale }: { locale: Locale }) {
  const [topic, setTopic] = useState(0);
  const message = contact.topics[topic].message[locale];
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    contact.subject[locale],
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section className="wrap contact" id="contact" data-knot="end">
      <h2>
        {contact.title[locale]} <em>{contact.titleAccent[locale]}</em> {contact.titleEnd[locale]}
      </h2>
      <div className="topics" role="group" aria-label={contact.topicLabel[locale]}>
        {contact.topics.map((item, index) => (
          <button
            key={item.label.en}
            type="button"
            aria-pressed={topic === index}
            onClick={() => setTopic(index)}
          >
            {item.label[locale]}
          </button>
        ))}
      </div>
      <div className="note paper stitched">
        <p aria-live="polite">{message}</p>
        <div className="actions">
          <a className="button button-thread" href={mailto}>
            {contact.send[locale]}
          </a>
          <CopyButton text={message} label={contact.copy[locale]} locale={locale} />
        </div>
      </div>
      <p className="links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </section>
  );
}
