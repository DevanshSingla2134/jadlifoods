"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

interface EnquiryFormProps {
  defaultProduct?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  defaultProduct = "",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [productInterest, setProductInterest] = useState(
    defaultProduct || "Fruit Pulp & Concentrates"
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const productOptions = [
    ...PRODUCT_CATEGORIES.map((c) => c.name),
    "Alphonso Mango Pulp",
    "Totapuri Mango Pulp / Concentrate",
    "Guava Pulp / Concentrate",
    "Banana Puree (Natural / Acidified)",
    "Tamarind Concentrate",
    "IQF Mango / Papaya Dices",
    "Mansa FMCG Retail & HORECA Range",
    "Private Label / OEM Manufacturing",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid business email address.");
      setStatus("error");
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg("Please provide a valid phone number.");
      setStatus("error");
      return;
    }
    if (!country.trim()) {
      setErrorMsg("Please enter your country.");
      setStatus("error");
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg("Please describe your volume, packaging, or sample requirements.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          country,
          companyName,
          productInterest,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please check your inputs.");
        setStatus("error");
        return;
      }

      setReferenceId(data.referenceId || "");
      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setCountry("");
      setCompanyName("");
      setMessage("");
      if (onSuccess) onSuccess();
    } catch {
      setErrorMsg("Network error while submitting your enquiry. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-forest/5 border border-leaf/30 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-forest mb-2">
          Enquiry Received Successfully
        </h3>
        <p className="text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed mb-4">
          Thank you for reaching out to Jadli Foods (India) Pvt. Ltd. Our export and commercial team at our New Delhi headquarters will review your requirement and respond promptly.
        </p>
        {referenceId && (
          <div className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-forest border border-forest/15 mb-5">
            Reference ID: {referenceId}
          </div>
        )}
        <div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-forest underline underline-offset-4 hover:text-leaf transition-colors"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition-all";
  const labelClass = "block text-xs font-semibold uppercase tracking-[0.12em] text-forest/80 mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status === "error" && errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            placeholder="e.g. Rajesh Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Business Email *
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            placeholder="+91 / +1 / +49 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-country" className={labelClass}>
            Country *
          </label>
          <input
            id="enquiry-country"
            type="text"
            required
            placeholder="e.g. Germany, UAE, USA, India"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="enquiry-company" className={labelClass}>
            Company Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            placeholder="Your organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="enquiry-product" className={labelClass}>
            Product Interest
          </label>
          <select
            id="enquiry-product"
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            className={inputClass}
          >
            {!productOptions.includes(productInterest) && productInterest && (
              <option value={productInterest}>{productInterest}</option>
            )}
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Requirement Details & Message *
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          required
          placeholder="Tell us about your required product, packaging (Aseptic Drums / Cans / IQF / Mansa Retail), estimated container volume, or sample request..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-forest/15 transition-all hover:bg-forest-deep hover:shadow-xl disabled:opacity-60 cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <span>Submit Enquiry</span>
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
