import data from "./content.json";
export const asset = (file: string) =>
  import.meta.env.BASE_URL + "images/" + file;
export type Book = (label?: string) => void;
export const phone = (number: string) => "tel:+39" + number.replaceAll(" ", "");
export const { services, teams, technologies, contact } = data;
export function Brand({ home }: { home: () => void }) {
  return (
    <a
      className="brand"
      href="#home"
      aria-label="ATOTIS homepage"
      onClick={home}
    >
      <img
        width="204"
        height="212"
        src={asset("brand.webp")}
        alt="ATOTIS Centro Medico Odontoiatrico"
      />
    </a>
  );
}
export function Photo({ name, alt }: { name: string; alt: string }) {
  const responsive = name.includes("1000");
  return (
    <img
      loading="lazy"
      decoding="async"
      src={asset("atotis-" + name + ".webp")}
      alt={alt}
      srcSet={
        responsive
          ? [640, 1000, 1600]
              .map(
                (w) =>
                  asset("atotis-" + name.replace("1000", String(w)) + ".webp") +
                  " " +
                  w +
                  "w",
              )
              .join(", ")
          : undefined
      }
      sizes={responsive ? "(max-width:760px) 100vw, 50vw" : undefined}
    />
  );
}
