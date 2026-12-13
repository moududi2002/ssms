import type { Metadata } from "next";
import { PageBanner } from "@/components/ui";
import { InnerLayout } from "@/components/Sidebar";
import { ManagementView } from "@/components/ManagementView";

export const metadata: Metadata = { title: "ব্যবস্থাপনা" };

export default function ManagementPage() {
  return (
    <>
      <PageBanner title="ব্যবস্থাপনা" titleEn="Management" text="আমাদের নেতৃত্ব, কমিটি, পরামর্শক বোর্ড ও সাংগঠনিক কাঠামো জানুন।" crumbs={[{ label: "ব্যবস্থাপনা" }]} />
      <InnerLayout section="/management">
        <ManagementView />
      </InnerLayout>
    </>
  );
}
