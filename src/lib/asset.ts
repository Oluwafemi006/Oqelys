/**
 * Préfixe un chemin local (ex. "/images/logo.webp") avec le basePath du site.
 * Les URL externes (https://…) sont renvoyées telles quelles.
 * Nécessaire car next/image n'ajoute pas le basePath aux images locales.
 */
export function asset(src: string): string {
  if (!src.startsWith("/")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}`;
}
