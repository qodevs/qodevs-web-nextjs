import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("tr", "/blog/bsi-tr-03161");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
