"use client";

import { useRef, useState } from "react";
import ContactCaptcha from "@/components/contact/ContactCaptcha";

import {
  UserRound,
  Mail,
  FileText,
  MessageSquare,
  ArrowUpRight,
  Check,
  Info,
  Send,
  LoaderCircle,
  CheckCircle2,
  CircleAlert,
  ChevronDown,
  LockKeyhole,
  Users,
} from "lucide-react";


/* ========================================
   VINS PORTFOLIO 2027
   CONTACT CONFIGURATION
======================================== */

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

const CC_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_CC_EMAIL || "";

const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

const MAX_MESSAGE_LENGTH = 3000;

const initialForm = {
  name: "",
  email: "",
  cc: "",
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

  min-h-12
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

  disabled:cursor-not-allowed
  disabled:opacity-60
`;

const labelClass = `
  mb-2 block

  text-sm
  font-medium
  leading-relaxed
  text-foreground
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

        rounded-lg py-2

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-foreground
      "
    >
      <div
        className="
          grid size-12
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

      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted">
          {label}
        </p>

        <p
          className="
            mt-1 wrap-anywhere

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
        className="shrink-0"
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
          mt-3 max-w-[50ch]

          text-base
          leading-[1.8]
          text-muted
        "
      >
        Have a project in mind or want to discuss
        an opportunity? Feel free to reach out
        through the available contact channel.
      </p>


      {/* Contact email */}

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
                  mt-0.5 shrink-0
                  text-foreground
                "
              />

              <span
                className="
                  min-w-0 wrap-anywhere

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
  required = true,
  ...props
}) {
  const id = `contact-${name}`;

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className={labelClass}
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
          required={required}
          {...props}
          className={inputClass}
        />
      </div>
    </div>
  );
}


/* ========================================
   PRIMARY EMAIL RECIPIENT
======================================== */

function RecipientInput() {
  return (
    <div className="min-w-0">

      <label
        htmlFor="contact-recipient"
        className={labelClass}
      >
        To
      </label>

      <div className="relative">
        <Mail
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
          id="contact-recipient"
          type="text"

          value={
            CONTACT_EMAIL ||
            "Contact administrator"
          }

          readOnly

          className={`
            ${inputClass}

            pr-11
            bg-surface-alt
            cursor-default
          `}
        />

        <LockKeyhole
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"

          className="
            pointer-events-none

            absolute right-4 top-1/2
            -translate-y-1/2

            text-muted
          "
        />
      </div>

      <p
        className="
          mt-2

          text-xs
          leading-relaxed
          text-muted
        "
      >
        Your message will be sent to the primary
        contact recipient.
      </p>

    </div>
  );
}


/* ========================================
   CC RECIPIENT
======================================== */

function CCInput({ value, onChange }) {
  return (
    <div className="min-w-0">

      <label
        htmlFor="contact-cc"
        className={labelClass}
      >
        CC{" "}
        <span className="font-normal text-muted">
          (optional)
        </span>
      </label>

      <div className="relative">

        <Users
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

        <select
          id="contact-cc"
          name="cc"

          value={value}
          onChange={onChange}

          disabled={!CC_EMAIL}
          aria-describedby="contact-cc-note"

          className={`
            ${inputClass}

            appearance-none
            pr-11
          `}
        >
          <option value="">
            No CC
          </option>

          {CC_EMAIL && (
            <option value="additional">
              {CC_EMAIL}
            </option>
          )}
        </select>

        <ChevronDown
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"

          className="
            pointer-events-none

            absolute right-4 top-1/2
            -translate-y-1/2

            text-muted
          "
        />

      </div>

      <p
        id="contact-cc-note"

        className="
          mt-2

          text-xs
          leading-relaxed
          text-muted
        "
      >
        {CC_EMAIL
          ? "Select an additional recipient to receive a copy of your message."
          : "No additional recipient is currently available."}
      </p>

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
        className={labelClass}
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
   FORM NOTIFICATION
======================================== */

function FormNotice({ notice }) {
  const NoticeIcon =
    notice?.type === "success"
      ? CheckCircle2
      : notice?.type === "error"
        ? CircleAlert
        : Info;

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
          <NoticeIcon
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"

            className={`
              mt-0.5 shrink-0

              ${
                notice.type === "success"
                  ? "text-success"
                  : notice.type === "error"
                    ? "text-error"
                    : "text-foreground"
              }
            `}
          />

          <div className="min-w-0 flex-1">
            <p
              className="
                text-sm
                font-semibold
                text-foreground
              "
            >
              {notice.title}
            </p>

            <p
              className="
                mt-1 wrap-anywhere

                text-sm
                leading-relaxed
                text-muted
              "
            >
              {notice.message}
            </p>
          </div>

        </div>
      )}
    </div>
  );
}


/* ========================================
   CONTACT FORM
======================================== */

function ContactForm() {
  const [form, setForm] =
    useState(initialForm);

  const [notice, setNotice] =
    useState(null);

  const [sending, setSending] =
    useState(false);

  const sendingRef = useRef(false);

  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef(null);


  /* ========================================
     HANDLE FIELD CHANGES
  ======================================== */

  function handleChange(event) {
    const { name, value } = event.target;

    event.target.setCustomValidity?.("");

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice(null);
  }


  /* ========================================
     SUBMIT CONTACT FORM
  ======================================== */

  async function handleSubmit(event) {
    event.preventDefault();

    const honeypot =
      event.currentTarget.elements
        .namedItem("_gotcha")?.value || "";

    if (sendingRef.current) return;

    if (!FORM_ENDPOINT) {
      setNotice({
        type: "error",
        title: "Service unavailable",
        message:
          "The contact form has not been configured.",
      });

      return;
    }


    /* Normalize input values */

    const fields = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };


    /* Validate required fields */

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


    /* Validate CC selection */

    if (
      form.cc &&
      (form.cc !== "additional" || !CC_EMAIL)
    ) {
      setNotice({
        type: "error",
        title: "Invalid recipient",
        message:
          "Please select an available CC recipient.",
      });

      return;
    }


    /* Require a fresh Turnstile token */

    if (!captchaToken) {
      setNotice({
        type: "error",
        title: "Security verification required",
        message: "Please complete the security verification before sending your message.",
      });
      return;
    }

    /* Prepare submission */

    sendingRef.current = true;

    setSending(true);
    setNotice(null);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          name: fields.name,

          email: fields.email,

          subject:
            `[VINS Portfolio] ${fields.subject}`,

          message: fields.message,

          cc:
            form.cc === "additional"
              ? "additional"
              : "none",

          cc_recipient:
            form.cc === "additional"
              ? CC_EMAIL
              : "None",

          source: "VINS Portfolio 2027",

          _gotcha: honeypot,

          "cf-turnstile-response": captchaToken,
        }),
      });


      /* Handle rate limiting */

      if (response.status === 429) {
        setNotice({
          type: "error",
          title: "Too many requests",
          message:
            "Please try again in a few moments.",
        });

        return;
      }


      /* Handle submission errors */

      if (!response.ok) {
        setNotice({
          type: "error",
          title: "Unable to send message",
          message:
            "Your submission was not accepted. Please complete a new security verification and try again, or contact us directly by email.",
        });
        return;
      }


      /* Submission accepted */

      setForm({ ...initialForm });

      setNotice({
        type: "success",
        title: "Message submitted",
        message:
          "Thank you for reaching out. Your message has been submitted successfully.",
      });

    } catch {
      setNotice({
        type: "error",
        title: "Unable to send message",
        message:
          "Please check your connection and try again. You can also contact us directly by email.",
      });

    } finally {
      // Turnstile tokens are single-use. Refresh after every request.
      setCaptchaToken("");
      sendingRef.current = false;
      setSending(false);
      captchaRef.current?.reset();
    }
  }


  /* ========================================
     CONTACT FORM LAYOUT
  ======================================== */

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
        All fields are required unless marked optional.
      </p>


      <form
        onSubmit={handleSubmit}
        aria-busy={sending}
        className="mt-6 md:mt-7"
      >

        {/* Honeypot spam protection */}

        <div hidden aria-hidden="true">
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <fieldset
          disabled={sending}

          className="
            min-w-0
            space-y-5
          "
        >

          {/* Primary recipient */}

          <RecipientInput />


          {/* Sender name */}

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


          {/* Sender email */}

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


          {/* Additional recipient */}

          <CCInput
            value={form.cc}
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

        </fieldset>

        {/* Cloudflare Turnstile CAPTCHA */}
        <div className="mt-5">
          <ContactCaptcha
            widgetRef={captchaRef}
            onVerify={setCaptchaToken}
          />
        </div>


        {/* ========================================
            SUBMIT BUTTON
        ======================================== */}

        <button
          type="submit"

          disabled={
            sending || !FORM_ENDPOINT || !captchaToken
          }

          aria-describedby="contact-form-note"

          className="
            btn btn-primary

            mt-5 w-full
            justify-center gap-2

            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {sending ? (
            <>
              <LoaderCircle
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"

                className="
                  shrink-0
                  motion-safe:animate-spin
                "
              />

              Sending Message...
            </>
          ) : (
            <>
              Send Message

              <Send
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0"
              />
            </>
          )}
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
          Your message is processed through Formspree
          and forwarded to the configured email
          recipients. Cloudflare Turnstile verifies the
          submission before processing. No email application
          is required.
        </p>


        {/* Service configuration status */}

        {!FORM_ENDPOINT && (
          <p
            className="
              mt-2

              text-xs
              leading-relaxed
              text-error
            "
          >
            The contact service is currently unavailable.
          </p>
        )}


        {/* Notification */}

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