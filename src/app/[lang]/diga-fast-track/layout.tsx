import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("diga", "/diga-fast-track");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
