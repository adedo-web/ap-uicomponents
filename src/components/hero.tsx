"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Search } from "lucide-react";
import { BenchChart } from "./bench-chart";

type Status = "idle" | "error" | "done";

export function Hero() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Demo only: nothing leaves the browser.
    setStatus(value.trim() ? "done" : "error");
  }

  return (
    <section id="hero" className="hx">
      <div className="hx-grid-wrap">
        <div className="hx-copy">
          <h1 className="hx-rise" style={{ ["--d" as string]: "0ms" }}>
            A free audit for your product&rsquo;s real UI.
          </h1>
          <p className="hx-lede hx-rise" style={{ ["--d" as string]: "90ms" }}>
            We&rsquo;ll look at the interface you&rsquo;ve shipped and map every
            part to an accessible, themeable component. Then we&rsquo;ll tune
            the tokens, motion, and focus states to fit, so you ship less code
            and fewer regressions.
          </p>
          <p className="hx-lede hx-rise" style={{ ["--d" as string]: "160ms" }}>
            If it doesn&rsquo;t fit your stack, you keep the audit for free.
          </p>

          <form
            className="hx-entry hx-rise"
            style={{ ["--d" as string]: "240ms" }}
            onSubmit={onSubmit}
            noValidate
          >
            <Search
              aria-hidden="true"
              size={15}
              strokeWidth={1.6}
              className="hx-entry-icon"
            />
            <label htmlFor="hx-input" className="sr-only">
              Work email or project name
            </label>
            <input
              id="hx-input"
              type="text"
              placeholder="Work email or project"
              autoComplete="off"
              value={value}
              aria-invalid={status === "error"}
              aria-describedby="hx-status"
              onChange={(e) => {
                setValue(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
            />
            <button type="submit" className="hx-submit">
              {status === "done" ? (
                <>
                  <Check aria-hidden="true" size={15} strokeWidth={2} /> Request
                  received
                </>
              ) : (
                <>
                  Apply for a free audit
                  <ArrowRight
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.8}
                    className="hx-submit-arrow"
                  />
                </>
              )}
            </button>
          </form>
          <p
            id="hx-status"
            className="hx-status"
            data-state={status}
            role="status"
            aria-live="polite"
          >
            {status === "error" && "Add an email or project name to continue."}
            {status === "done" &&
              "Thanks. This demo doesn’t send anything, so there’s nothing to wait for."}
          </p>
        </div>

        <div
          className="hx-chart hx-rise"
          style={{ ["--d" as string]: "200ms" }}
        >
          <BenchChart />
        </div>
      </div>
    </section>
  );
}
