import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("blog", "/blog");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
