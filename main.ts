import { mkdirSync, writeFileSync } from "node:fs";

// One reusable studio product-photo prompt formula plus a filled
// example. Only the bracketed slots change between products; every
// photographic decision (angle, lens, lighting, background, style)
// is locked in the text so a seller never has to guess.
const entry = `FORMULA (swap brackets only): "[PRODUCT] studio e-commerce photo, centered; angle three-quarter eye-level; lens 85mm f/8, sharp throughout; lighting softbox upper-left + white bounce right, soft shadow below; background seamless matte [COLOR], soft gradient, faint reflection; style premium minimalist catalog, true color, crisp label/texture, square, product fills 75%, no props/text/hands."
EXAMPLE: "Amber glass dropper bottle studio e-commerce photo, centered; angle three-quarter eye-level; lens 85mm f/8, sharp throughout; lighting softbox upper-left + white bounce right, soft shadow below; background seamless matte warm beige, soft gradient, faint reflection; style premium minimalist catalog, true color, crisp label/texture, square, product fills 75%, no props/text/hands."`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
