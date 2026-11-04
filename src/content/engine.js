// One definition per page: its current text. From that come the Admin fields, the values they
// start with, and the fallback the site uses for anything left empty, so they can never drift.

const IMAGE_KEY = /(image|logo|photo|poster|favicon)$/i;
const URL_KEY = /url$/i;
const LONG_TEXT = 70;

const NAMES = {
  seo: "Google & link preview",
  eyebrow: "Small label above the heading",
  title: "Heading",
  accent: "Heading, italic part",
  text: "Text",
  cta: "Button text",
  link: "Link",
  label: "Label",
  items: "Items",
};

const humanize = (key) =>
  NAMES[key] || key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (letter) => letter.toUpperCase());

function fieldFor(name, value, sections, path) {
  const title = sections[path] || humanize(name);
  const base = { name, title };

  if (IMAGE_KEY.test(name)) {
    return { ...base, type: "image", options: { hotspot: true }, description: "Leave empty to keep the current image. Upload to replace it." };
  }
  if (typeof value === "number") return { ...base, type: "number" };
  if (typeof value === "boolean") return { ...base, type: "boolean" };
  if (URL_KEY.test(name)) return { ...base, type: "url" };
  if (typeof value === "string") {
    return value.length > LONG_TEXT || value.includes("\n") ? { ...base, type: "text", rows: 3 } : { ...base, type: "string" };
  }
  if (Array.isArray(value)) {
    const sample = value[0];
    if (typeof sample === "string") return { ...base, type: "array", of: [{ type: "string" }] };
    const fields = Object.entries(sample).map(([key, inner]) => fieldFor(key, inner, sections, `${path}.${key}`));
    const firstText = fields.find((field) => field.type === "string" || field.type === "text")?.name;
    return {
      ...base,
      type: "array",
      of: [{ type: "object", name: `${name}Item`, title: humanize(name), fields, preview: firstText ? { select: { title: firstText } } : undefined }],
    };
  }
  return {
    ...base,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: Object.entries(value).map(([key, inner]) => fieldFor(key, inner, sections, `${path}.${key}`)),
  };
}

// Images cannot start filled in, and list items need keys for the Admin to edit them.
function startingValue(value, name = "") {
  if (IMAGE_KEY.test(name)) return undefined;
  if (Array.isArray(value)) {
    return value.map((item, index) => (typeof item === "object" ? { _key: `item${index}`, _type: `${name}Item`, ...startingValue(item) } : item));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, startingValue(inner, key)]).filter(([, inner]) => inner !== undefined));
  }
  return value;
}

export function toSchema(type, title, defaults, sections = {}, description) {
  return {
    name: type,
    title,
    type: "document",
    description,
    fields: Object.entries(defaults).map(([key, value]) => {
      const field = fieldFor(key, value, sections, key);
      return field.type === "object" ? { ...field, options: { collapsible: true, collapsed: key !== Object.keys(defaults)[0] } } : field;
    }),
    initialValue: startingValue(defaults),
    preview: { prepare: () => ({ title }) },
  };
}

const isEmpty = (value) => value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);

// Admin values win. Anything empty keeps the text or image already in the code.
export function mergeContent(defaults, saved, imageUrl, name = "") {
  if (IMAGE_KEY.test(name)) return saved?.asset ? imageUrl(saved) : defaults;
  if (isEmpty(saved)) return defaults;
  if (Array.isArray(defaults)) {
    const sample = defaults[0];
    if (!Array.isArray(saved)) return defaults;
    if (typeof sample !== "object") return saved;
    return saved.map((item, index) =>
      Object.fromEntries(Object.keys(sample).map((key) => {
        const own = defaults[index]?.[key];
        if (IMAGE_KEY.test(key)) return [key, mergeContent(own ?? "", item?.[key], imageUrl, key)];
        if (Array.isArray(sample[key])) return [key, mergeContent(own ?? sample[key], item?.[key], imageUrl, key)];
        return [key, item?.[key] ?? (typeof sample[key] === "string" ? "" : sample[key])];
      }))
    );
  }
  if (typeof defaults === "object" && defaults) {
    return Object.fromEntries(Object.keys(defaults).map((key) => [key, mergeContent(defaults[key], saved?.[key], imageUrl, key)]));
  }
  return saved;
}
