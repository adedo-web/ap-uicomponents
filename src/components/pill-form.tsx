"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Check, Search } from "lucide-react";

type Status = "idle" | "error" | "done";

/** The pill-shaped audit request field (demo only: nothing leaves the browser). */
export function PillForm({
  label = "Apply for a free audit",
}: {
  label?: string;
}) {
  const id = useId();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(value.trim() ? "done" : "error");
  }

  return (
    <div className="pf">
      <form className="hx-entry" onSubmit={onSubmit} noValidate>
        <Search
          aria-hidden="true"
          size={15}
          strokeWidth={1.6}
          className="hx-entry-icon"
        />
        <label htmlFor={`${id}-in`} className="sr-only">
          Work email or project name
        </label>
        <input
          id={`${id}-in`}
          type="text"
          placeholder="Work email or project"
          autoComplete="off"
          value={value}
          aria-invalid={status === "error"}
          aria-describedby={`${id}-status`}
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
              {label}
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
        id={`${id}-status`}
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
  );
}
