import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://nath.skima.online"),
  title: "Nath Chiemerie Okonkwo — Digital Product Builder",
  description: "The selected work, products and experiments of Nath Chiemerie Okonkwo.",
  openGraph: { title: "Nath — Digital Product Builder", description: "Building digital products with purpose.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}