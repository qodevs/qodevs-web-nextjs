import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("terms", "/terms-of-service");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
