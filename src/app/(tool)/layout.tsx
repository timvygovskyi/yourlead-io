import type { Metadata } from "next";

const title = "yourlead.io — Find customers before your competitors";
const description =
  "We scan thousands of online signals daily and send you a ready-to-send message for each new lead, so you reach the customer before your competitor even sees it.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yourlead.io"),
  title,
  description,
  alternates: { canonical: "/leadgentool" },
  openGraph: {
    type: "website",
    siteName: "yourlead.io",
    url: "/leadgentool",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export default function ToolLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
