import type { Metadata } from "next";
import { PageBanner } from "@/components/ui";
import { InnerLayout } from "@/components/Sidebar";
import { MembershipForm, VolunteerForm } from "@/components/JoinForms";

export const metadata: Metadata = { title: "যুক্ত হোন" };

export default function JoinPage() {
  return (
    <>
      <PageBanner title="যুক্ত হোন" titleEn="Join Us" text="সাধারণ, আজীবন, দাতা বা কর্জে হাসানাহ সদস্য হিসেবে আমাদের সাথে যুক্ত হোন।" crumbs={[{ label: "যুক্ত হোন" }]} />
      <InnerLayout section="/join">
        <MembershipForm />
        <VolunteerForm />
      </InnerLayout>
    </>
  );
}
