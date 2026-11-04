import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Our Video Editing Process in 5 Steps | The Editly Foundry Co.",
  description: "How our video editing process works, from brief to delivery. Five clear steps, a first cut in 24–48 hours and one shared place for feedback.",
  path: "/workflow",
});

export default function Layout({ children }) {
  return children;
}
