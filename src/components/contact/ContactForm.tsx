"use client";

import { FormEvent, useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { ArrowRight } from "lucide-react";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import { stripScriptTags } from "@/lib/input-safety";

const fieldLimits = {
  name: 50,
  email: 254,
  phone: 15,
  subject: 200,
  message: 500,
};

const countryOptions = getCountries()
  .map((country) => ({
    country,
    callingCode: getCountryCallingCode(country),
  }))
  .sort((first, second) =>
    first.country < second.country ? -1 : first.country > second.country ? 1 : 0,
  );

type ContactResponse = {
  success?: boolean;
  message?: string;
  errors?: { field: string; message: string }[];
};

export default function ContactForm() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>("IN");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const formElement = event.currentTarget;

    const form = new FormData(formElement);
    const fields = Object.fromEntries(
      Object.keys(fieldLimits).map((field) => [field, String(form.get(field) ?? "").trim()]),
    );
    const emptyField = Object.keys(fieldLimits).find((field) => !fields[field]);
    if (emptyField) {
      setMessage(`Please enter a value for ${emptyField}.`);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    const phoneNumber = parsePhoneNumberFromString(fields.phone, selectedCountry);
    if (!phoneNumber?.isValid()) {
      setMessage("Please enter a valid phone number for the selected country.");
      return;
    }
    fields.phone = phoneNumber.number;

    if (!captchaToken) {
      setMessage("Please complete the CAPTCHA before submitting.");
      return;
    }

    const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001").replace(/\/+$/, "");
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, recaptchaToken: captchaToken }),
      });
      const result: ContactResponse | null = await response.json().catch(() => null);

      if (!response.ok) {
        const issue = result?.errors?.[0];
        setMessage(issue ? `${issue.field}: ${issue.message}` : result?.message || "Unable to send your message.");
        return;
      }

      if (!result?.success) {
        setMessage("Could not confirm that your message was sent.");
        return;
      }

      formElement.reset();
      setSelectedCountry("IN");
      setMessage(result.message || "Your message was sent.");
    } catch {
      setMessage("Could not reach the contact service. Please try again.");
    } finally {
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "min-h-[52px] w-full border border-neutral-300 bg-white px-4 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#e69a2d]";

  return (
    <form
      onSubmit={handleSubmit}
      onInput={(event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
          target.value = stripScriptTags(target.value);
        }
      }}
    >
      {/* NAME + EMAIL */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-neutral-800"
          >
            Name <span className="text-[#e69a2d]">*</span>
          </label>

          <input
            id="name"
            name="name"
            maxLength={fieldLimits.name}
            type="text"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-neutral-800"
          >
            Email <span className="text-[#e69a2d]">*</span>
          </label>

          <input
            id="email"
            name="email"
            maxLength={fieldLimits.email}
            type="email"
            required
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      {/* PHONE + SUBJECT */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-neutral-800"
          >
            Phone <span className="text-[#e69a2d]">*</span>
          </label>

          <div className="grid grid-cols-[minmax(0,150px)_minmax(0,1fr)]">
            <select
              aria-label="Phone country code"
              value={selectedCountry}
              onChange={(event) => setSelectedCountry(event.target.value as CountryCode)}
              className="min-h-[52px] min-w-0 border border-r-0 border-neutral-300 bg-white px-3 text-sm outline-none transition-colors focus:border-[#e69a2d]"
            >
              {countryOptions.map(({ country, callingCode }) => (
                <option key={country} value={country}>
                  {country} (+{callingCode})
                </option>
              ))}
            </select>
            <input
              id="phone"
              name="phone"
              maxLength={fieldLimits.phone}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="tel-national"
              required
              placeholder="9876543210"
              onInput={(event) => {
                event.currentTarget.value = event.currentTarget.value.replace(
                  /\D/g,
                  "",
                );
              }}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-sm font-medium text-neutral-800"
          >
            Subject <span className="text-[#e69a2d]">*</span>
          </label>

          <input
            id="subject"
            name="subject"
            maxLength={fieldLimits.subject}
            type="text"
            required
            placeholder="Project, partnership, press..."
            className={inputClass}
          />
        </div>
      </div>

      {/* MESSAGE */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-neutral-800"
        >
          Message <span className="text-[#e69a2d]">*</span>
        </label>

        <textarea
          id="message"
          name="message"
          maxLength={fieldLimits.message}
          required
          rows={6}
          placeholder="Tell us about your idea, project, or inquiry..."
          className="w-full resize-none border border-neutral-300 bg-white px-4 py-4 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#e69a2d]"
        />
      </div>

      {/* CAPTCHA */}
      <div className="mt-6 overflow-x-auto">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={
            process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ??
            "YOUR_RECAPTCHA_SITE_KEY"
          }
          onChange={(token) => {
            setCaptchaToken(token);
            setMessage("");
          }}
          onExpired={() => setCaptchaToken(null)}
        />
      </div>

      {/* STATUS */}
      {message && (
        <p role="status" className="mt-4 text-sm text-neutral-600">
          {message}
        </p>
      )}

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-3 bg-[#e69a2d] px-8 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#d88b21] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send message"}

        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </form>
  );
}
