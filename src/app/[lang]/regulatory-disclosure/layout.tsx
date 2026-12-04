import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("regulatory", "/regulatory-disclosure");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
