import DOMPurify from "dompurify";

export const svgIcon = `
  <svg
    class="mt-1 w-5 h-5 flex-none text-brand"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fill-rule="evenodd"
      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
      clip-rule="evenodd"
    />
  </svg>
`;

/**
 * Makes PocketBase rich text safe to put on the page, then adds a check
 * icon in front of every list item.
 *
 * DOMPurify removes anything that could run code (<script>, onclick=...,
 * javascript: links). Without it, anyone who got into the PocketBase admin
 * could add a script that runs for every visitor.
 */
export function preprocessRichText(content: string | undefined): string {
  if (!content) return "";

  // DOMPurify needs a browser. Without one it would return the HTML
  // unchecked, so return nothing instead. Content is only loaded in the
  // browser (usePocketBase), so this never hides real content.
  if (!DOMPurify.isSupported) return "";

  const safeContent = DOMPurify.sanitize(content);

  // The icon is added after cleaning: it's our own trusted markup
  return safeContent
    .replace(/<li>/g, `<li class="flex gap-x-3">${svgIcon}<span>`)
    .replace(/<\/li>/g, `</span></li>`);
}
