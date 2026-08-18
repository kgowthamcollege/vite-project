import HtmlBlock from "./Htmlblock";
import blogMarkup from "../../lib/markup/blogMarkup";

export default function Blog() {
  return <HtmlBlock html={blogMarkup} />;
}
