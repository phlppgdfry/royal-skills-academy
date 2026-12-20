/** Next Link prefixes routes itself; plain public-file anchors need this prefix. */
export function publicFile(path: `/${string}`) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
