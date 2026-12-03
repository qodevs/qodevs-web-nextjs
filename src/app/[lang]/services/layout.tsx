import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("services", "/services");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
