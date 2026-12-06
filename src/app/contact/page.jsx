"use client";

import { useState } from "react";

import {
  UserRound,
  Mail,
  FileText,
  MessageSquare,
  ArrowUpRight,
  Check,
  Info,
} from "lucide-react";


/* ========================================
   CONTACT CONFIGURATION
======================================== */

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

const MAX_MESSAGE_LENGTH = 3000;

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inquiries = [
  "Professional opportunities",
  "Project collaborations",
  "Design and development inquiries",
  "Portfolio feedback",
];


/* ========================================
   FORM FOUNDATION
======================================== */

const inputClass = `
  contact-input

  min-h-[48px]
  w-full min-w-0

  rounded-md
  border border-border-strong
  bg-background

  pl-11 pr-4 py-3

  text-sm
  leading-relaxed
  text-foreground

  placeholder:text-muted

  outline-none

  motion-safe:transition-colors
  motion-safe:duration-200

  focus:border-foreground
`;


/* ========================================
   PAGE HEADER
======================================== */

function ContactHeader() {
  return (
    <header className="mb-8 md:mb-10">

      <h1
        id="contact-title"
        className="display text-foreground"
      >
        Contact
      </h1>

      <p
        className="
          mt-3 max-w-[75ch]

          text-base
          leading-relaxed
          text-muted
        "
      >
        Get in touch for professional inquiries,
        collaborations, and feedback.
      </p>

    </header>
  );
}


/* ========================================
   CONTACT INFORMATION ITEM
======================================== */

function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
}) {
  return (
    <a
      href={href}
      className="
        group flex min-w-0
        items-center gap-4

        rounded-lg
        py-2

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-foreground
      "
    >

      {/* Contact icon */}

      <div
        className="
          grid size-[48px]
          shrink-0 place-items-center

          rounded-md
          bg-surface-alt
          text-foreground

          motion-safe:transition-colors
          motion-safe:duration-200

          group-hover:bg-foreground
          group-hover:text-background
        "
      >
        <Icon
          size={22}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </div>


      {/* Contact information */}

      <div className="min-w-0 flex-1">

        <p
          className="
            text-xs
            leading-relaxed
            text-muted
          "
        >
          {label}
        </p>

        <p
          className="
            mt-1
            wrap-anywhere

            text-sm
            font-medium
            leading-relaxed

            text-foreground

            underline-offset-4
            group-hover:underline

            md:text-base
          "
        >
          {value}
        </p>

      </div>


      <ArrowUpRight
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-foreground"
      />

    </a>
  );
}


/* ========================================
   CONTACT INFORMATION
======================================== */

function ContactInformation() {
  return (
    <section
      aria-labelledby="contact-information-title"
      className="min-w-0"
    >

      <h2
        id="contact-information-title"
        className="heading-lg"
      >
        Get in touch
      </h2>

      <p
        className="
          mt-3
          max-w-[50ch]

          text-base
          leading-[1.8]
          text-muted
        "
      >
        Have a project in mind or want to discuss
        an opportunity? Feel free to reach out
        through the available contact channel.
      </p>


      {/* Email information */}

      <div className="mt-5 flex flex-col gap-3">

        {CONTACT_EMAIL ? (
          <ContactInfoItem
            icon={Mail}
            label="Email"
            value={CONTACT_EMAIL}
            href={`mailto:${CONTACT_EMAIL}`}
          />
        ) : (
          <p className="text-sm text-muted">
            Contact email is currently unavailable.
          </p>
        )}

      </div>


      {/* Inquiry types */}

      <div className="mt-8 md:mt-10">

        <h3
          className="
            text-base
            font-semibold
            text-foreground
          "
        >
          Open to discussions
        </h3>

        <ul className="mt-4 space-y-3">

          {inquiries.map((item) => (
            <li
              key={item}
              className="
                flex min-w-0
                items-start gap-3
              "
            >

              <Check
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="
                  mt-0.5
                  shrink-0
                  text-foreground
                "
              />

              <span
                className="
                  min-w-0
                  wrap-anywhere

                  text-sm
                  leading-relaxed
                  text-muted
                "
              >
                {item}
              </span>

            </li>
          ))}

        </ul>

      </div>

    </section>
  );
}


/* ========================================
   FORM INPUT
======================================== */

function FormInput({
  icon: Icon,
  label,
  name,
  ...props
}) {
  const id = `contact-${name}`;

  return (
    <div className="min-w-0">

      <label
        htmlFor={id}
        className="
          mb-2 block

          text-sm
          font-medium
          leading-relaxed
          text-foreground
        "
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

            text-muted
          "
        />

        <input
          id={id}
          name={name}
          required
          {...props}
          className={inputClass}
        />

      </div>

    </div>
  );
}


/* ========================================
   MESSAGE INPUT
======================================== */

function MessageInput({
  value,
  onChange,
}) {
  return (
    <div className="min-w-0">

      <label
        htmlFor="contact-message"
        className="
          mb-2 block

          text-sm
          font-medium
          leading-relaxed
          text-foreground
        "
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
            text-muted
          "
        />

        <textarea
          id="contact-message"
          name="message"

          rows={6}
          required

          maxLength={MAX_MESSAGE_LENGTH}

          value={value}
          onChange={onChange}

          placeholder="Write your message..."

          aria-describedby="message-counter"

          className={`
            ${inputClass}

            min-h-[160px]
            resize-y
          `}
        />

      </div>


      {/* Character counter */}

      <p
        id="message-counter"
        className="
          mt-2

          text-right
          text-xs
          tabular-nums
          text-muted
        "
      >
        {value.length} / {MAX_MESSAGE_LENGTH}
        {" characters"}
      </p>

    </div>
  );
}


/* ========================================
   FORM NOTICE
======================================== */

function FormNotice({ notice }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {notice && (
        <div
          className="
            mt-4

            flex items-start gap-3

            rounded-md
            bg-surface-alt

            p-4
          "
        >

          <Info
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
            className="
              mt-0.5
              shrink-0
              text-foreground
            "
          />

          <p
            className="
              min-w-0
              wrap-anywhere

              text-sm
              leading-relaxed
              text-muted
            "
          >
            {notice}
          </p>

        </div>
      )}
    </div>
  );
}


/* ========================================
   CONTACT FORM
======================================== */

function ContactForm() {
  const [form, setForm] = useState(initialForm);

  const [notice, setNotice] = useState("");


  /* Handle field changes */

  function handleChange(event) {
    const { name, value } = event.target;

    event.target.setCustomValidity("");

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
  }


  /* Open email application */

  function handleSubmit(event) {
    event.preventDefault();

    if (!CONTACT_EMAIL) {
      setNotice(
        "The contact email is currently unavailable."
      );

      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    const fields = {
      name,
      email,
      subject,
      message,
    };


    /* Prevent whitespace-only submissions */

    for (const [field, value] of Object.entries(fields)) {
      if (!value) {
        const input =
          event.currentTarget.elements.namedItem(field);

        input?.setCustomValidity(
          "Please complete this field."
        );

        input?.reportValidity();

        return;
      }
    }


    /* Construct email content */

    const emailSubject = encodeURIComponent(
      `[VINS Portfolio] ${subject}`
    );

    const emailBody = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\r\n")
    );

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${emailSubject}` +
      `&body=${emailBody}`;


    /* Inform the user without claiming delivery */

    setNotice(
      "Complete and send your message in your email application. If it did not open, use the direct email address."
    );

    window.location.href = mailtoUrl;
  }


  return (
    <section
      aria-labelledby="contact-form-title"
      className="min-w-0"
    >

      <h2
        id="contact-form-title"
        className="heading-lg"
      >
        Send a message
      </h2>

      <p
        className="
          mt-2

          text-sm
          leading-relaxed
          text-muted
        "
      >
        All fields are required.
      </p>


      <form
        onSubmit={handleSubmit}
        className="mt-6 md:mt-7"
      >

        <div className="space-y-5">

          {/* Name */}

          <FormInput
            icon={UserRound}

            label="Your name"
            name="name"
            type="text"

            placeholder="Enter your name"
            autoComplete="name"

            maxLength={100}

            value={form.name}
            onChange={handleChange}
          />


          {/* Email */}

          <FormInput
            icon={Mail}

            label="Your email"
            name="email"
            type="email"

            placeholder="Enter your email"
            autoComplete="email"

            maxLength={254}

            value={form.email}
            onChange={handleChange}
          />


          {/* Subject */}

          <FormInput
            icon={FileText}

            label="Subject"
            name="subject"
            type="text"

            placeholder="What is your inquiry about?"

            maxLength={150}

            value={form.subject}
            onChange={handleChange}
          />


          {/* Message */}

          <MessageInput
            value={form.message}
            onChange={handleChange}
          />

        </div>


        {/* Submit button */}

        <button
          type="submit"

          disabled={!CONTACT_EMAIL}

          aria-describedby="contact-form-note"

          className="
            btn btn-primary

            mt-5 w-full
            gap-2

            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >

          Open email draft

          <ArrowUpRight
            size={17}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0"
          />

        </button>


        {/* Submission information */}

        <p
          id="contact-form-note"
          className="
            mt-3

            text-xs
            leading-relaxed
            text-muted
          "
        >
          Your email application will open to complete
          and send the message. This form does not send
          emails automatically.
        </p>


        <FormNotice notice={notice} />

      </form>

    </section>
  );
}


/* ========================================
   CONTACT PAGE
======================================== */

export default function ContactPage() {
  return (
    <section
      aria-labelledby="contact-title"
      className="
        contact-page

        w-full

        bg-background
        font-sans
        text-foreground

        pt-8 pb-12

        md:pt-10 md:pb-14
        lg:pt-14 lg:pb-16
      "
    >

      <div className="container-main">

        {/* Page header */}

        <ContactHeader />


        {/* Contact layout */}

        <div
          className="
            contact-layout

            grid min-w-0
            grid-cols-1

            items-start
            gap-10

            lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]

            lg:gap-14
            xl:gap-20
          "
        >

          <ContactInformation />

          <ContactForm />

        </div>

      </div>

    </section>
  );
}