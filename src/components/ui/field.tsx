"use client";
import { useState } from "react";
import { Button } from "./index";
export function Field({
  command = "npx ap-ui add button",
}: {
  command?: string;
}) {
  const [value, setValue] = useState(command);
  const [status, setStatus] = useState("Copies the install command.");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied. Ready for your terminal.");
    } catch {
      setStatus("Select the command and copy it manually.");
    }
  }
  return (
    <div className="field-block">
      <div className="field">
        <input
          aria-label="Install command"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setStatus("Copies the install command.");
          }}
          spellCheck={false}
        />
        <Button size="lg" onClick={copy}>
          Copy <span aria-hidden="true">↗</span>
        </Button>
      </div>
      <p className="type-annotation" role="status">
        {status}
      </p>
    </div>
  );
}
