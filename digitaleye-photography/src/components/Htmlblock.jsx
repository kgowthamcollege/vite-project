// Renders a raw HTML fragment exactly as it was in the original static site.
// Used so every section keeps its exact markup, classes and structure
// (the CSS in app/globals.css targets these exact selectors).
export default function HtmlBlock({ html, as: As = "div" }) {
  return <As dangerouslySetInnerHTML={{ __html: html }} />;
}
