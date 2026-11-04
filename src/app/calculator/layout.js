import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Video Editing Cost Calculator | The Editly Foundry Co.",
  description: "Estimate what video editing costs each month and compare it with hiring in-house. Choose your formats and volume to see the number.",
  path: "/calculator",
});

export default function Layout({ children }) {
  return children;
}
