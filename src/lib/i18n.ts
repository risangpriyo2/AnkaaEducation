export const languages = ["id", "en"] as const;
export type Lang = (typeof languages)[number];

/** A text that exists in both languages. */
export type Text = Record<Lang, string>;

export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);

/** Indonesian lives at the root, English under /en. */
export const localePath = (lang: Lang, path: string) => {
  if (lang === "id") return path;
  return path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`;
};

/** Removes the language prefix, whichever way the page was reached. */
export const barePath = (pathname: string) => pathname.replace(/^\/(id|en)(?=\/|$)/, "") || "/";

export type PageProps = { params: Promise<{ lang: string }> };

export async function pageLang(params: PageProps["params"]): Promise<Lang> {
  const { lang } = await params;
  return isLang(lang) ? lang : "id";
}
