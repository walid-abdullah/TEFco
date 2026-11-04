import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Contact Our Video Editing Team | The Editly Foundry Co.",
  description: "Tell us about your videos and get a reply from our editing team. We work with founders, creators and brands in the US, UK and Europe.",
  path: "/contact",
});

export default function Layout({ children }) {
  return children;
}
