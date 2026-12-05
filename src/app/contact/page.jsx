
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

const contactInfo = [
  {
    title: "Email",
    value: "vin.simorangkir81@gmail.com",
    href: "mailto:vin.simorangkir81@gmail.com",
    icon: Mail,
  },
  {
    title: "Phone",
    value: "+62 822-8251-2619",
    href: "tel:+6282282512619",
    icon: Phone,
  },
];

const initialForm = {
  name: "",
  email: "",
  message: "",
};

const inputClass = `
  w-full
  rounded-[var(--radius-sm)]
  border border-[var(--color-border)]
  bg-white
  pl-12 pr-4 py-3.5
  text-sm
  text-[var(--color-foreground)]
  placeholder:text-[var(--color-muted)]
  outline-none
  transition-colors
  focus:border-[var(--color-brand)]
  focus:ring-2
  focus:ring-[var(--color-brand)]/10
`;

export default function ContactPage() {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState(initialForm);
  const [notice, setNotice] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:vin.simorangkir81@gmail.com?subject=${subject}&body=${body}`;

    setNotice(true);
  }

  return (
    <main
      className="
        section-space
        bg-white font-sans
        text-[var(--color-foreground)]
      "
    >
      <div className="container-main">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mb-10 lg:mb-14"
        >
          <h1 className="display">
            Contact
            <span className="text-[var(--color-brand-ink)]">
              .
            </span>
          </h1>
        </motion.header>

        <div
          className="
            grid items-start gap-6
            lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]
            lg:gap-10
          "
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              delay: reduceMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
            className="grid min-w-0 gap-5"
          >
            {contactInfo.map((item) => (
              <InfoCard
                key={item.title}
                {...item}
              />
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
            className="
              min-w-0
              rounded-[var(--radius-lg)]
              border border-[var(--color-border)]
              bg-white
              p-6 sm:p-8 lg:p-10
            "
          >
            <h2 className="mb-8 text-2xl font-semibold tracking-tight">
              Send a Message
            </h2>

            <div className="space-y-5">
              <Input
                icon={User}
                label="Your Name"
                name="name"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
              />

              <Input
                icon={Mail}
                label="Your Email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
              />

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute left-4 top-4
                      text-[var(--color-muted)]
                    "
                  />

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    maxLength={3000}
                    placeholder="Write your message..."
                    value={form.message}
                    onChange={handleChange}
                    className={`
                      ${inputClass}
                      min-h-[160px]
                      resize-y
                    `}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary group mt-6 w-full"
            >
              Send Message

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  motion-safe:transition-transform
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </button>

            {notice && (
              <p
                role="status"
                className="mt-4 text-sm leading-6 text-muted"
              >
                Please complete and send your message
                using your email application.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </main>
  );
}

function Input({ icon: Icon, label, name, ...props }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium"
      >
        {label}
      </label>

      <div className="relative">
        <Icon
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
          className="
            pointer-events-none
            absolute left-4 top-1/2
            -translate-y-1/2
            text-[var(--color-muted)]
          "
        />

        <input
          id={name}
          name={name}
          required
          {...props}
          className={inputClass}
        />
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, value, href }) {
  return (
    <a
      href={href}
      className="
        group block min-w-0
        rounded-[var(--radius-lg)]
        border border-[var(--color-border)]
        bg-white
        p-6 lg:p-8
        transition-colors
        hover:border-[var(--color-brand)]
      "
    >
      <div className="flex items-center justify-between gap-4">
        <div
          className="
            grid size-12 shrink-0
            place-items-center
            rounded-[var(--radius-md)]
            bg-[var(--color-brand-soft)]
            text-[var(--color-brand-ink)]
            transition-colors
            group-hover:bg-[var(--color-brand)]
            group-hover:text-[var(--color-on-brand)]
          "
        >
          <Icon
            size={22}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <ArrowUpRight
          size={19}
          strokeWidth={1.7}
          aria-hidden="true"
          className="
            text-[var(--color-muted)]
            transition-colors
            group-hover:text-[var(--color-brand-ink)]
          "
        />
      </div>

      <p className="mt-5 text-sm text-muted">
        {title}
      </p>

      <h2
        className="
          mt-2 break-all
          text-base font-semibold
          tracking-tight sm:text-lg
        "
      >
        {value}
      </h2>
    </a>
  );
}
