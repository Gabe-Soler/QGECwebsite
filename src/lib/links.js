/** Extra props for <a> so external (http/https) links open in a new tab safely. */
export const externalProps = (href) =>
  /^https?:\/\//i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
