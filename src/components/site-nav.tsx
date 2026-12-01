"use client";
import { useState, useEffect } from "react";
import { Button, ButtonLink } from "./ui";
const links = [
  ["Components", "#components"],
  ["Docs", "#docs"],
  ["Templates", "#templates"],
  ["Changelog", "#latest"],
  ["GitHub", "https://github.com/topics/react-components"],
];
export function SiteNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function revealDestination() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      let parent: HTMLElement | null = target;
      while (parent) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
        parent = parent.parentElement;
      }
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    revealDestination();
    window.addEventListener("hashchange", revealDestination);
    return () => window.removeEventListener("hashchange", revealDestination);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#" aria-label="AP UI home" className="wordmark">
          AP UI<span aria-hidden="true">®</span>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
          <ButtonLink href="#start" small>
            Get started <span aria-hidden="true">↗</span>
          </ButtonLink>
        </nav>
        <Button
          className="menu-button"
          variant="soft"
          size="sm"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label} ↗
            </a>
          ))}
          <a href="#start" onClick={() => setOpen(false)}>
            Get started ↗
          </a>
        </nav>
      )}
    </header>
  );
}
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let heroVisible = true,
      footerVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.id === "hero") heroVisible = entry.isIntersecting;
        else footerVisible = entry.isIntersecting;
      }
      setShow(!heroVisible && !footerVisible);
    });
    for (const id of ["hero", "footer"]) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`sticky-cta ${show ? "shown" : ""}`} inert={!show}>
      <a className="button button-default button-default-size" href="#start">
        Start building <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
