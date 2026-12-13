import type { Metadata } from "next";
import { LoginView } from "@/components/portal/LoginView";

export const metadata: Metadata = { title: "সদস্য পোর্টাল লগইন" };

export default function PortalLoginPage() {
  return <LoginView />;
}
