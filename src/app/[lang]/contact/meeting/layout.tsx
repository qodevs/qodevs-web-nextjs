import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("meeting", "/contact/meeting");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
