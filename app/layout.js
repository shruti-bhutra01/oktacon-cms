import "./globals.css";
import { CMSProvider } from "../components/CMSProvider";
import AppShell from "../components/AppShell";

export const metadata = {
  title: { default: "Oktacon CMS", template: "%s | Oktacon CMS" },
  description: "Oktacon CMS — content management workspace.",
  applicationName: "Oktacon CMS",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><CMSProvider><AppShell>{children}</AppShell></CMSProvider></body></html>;
}
