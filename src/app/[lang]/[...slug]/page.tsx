import { notFound } from "next/navigation";

// Any unknown path below /[lang] renders the localized not-found page inside the site layout
export default function CatchAll() {
  notFound();
}
