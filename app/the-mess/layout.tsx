import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Mess. | Zaib",
  description: "An archive of Zaib's visual experiments, brand explorations and side work.",
};

export default function TheMessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
