import { Reveal } from "./reveal";

export function Statement() {
  return (
    <section id="why" className="dk-statement">
      <Reveal>
        <p className="dk-gray">
          If your product ships generic components, your team will be rebuilding
          them again in 2027.
        </p>
        <p className="dk-white">
          We&rsquo;ll audit your UI for free. Seriously.
        </p>
      </Reveal>
    </section>
  );
}
