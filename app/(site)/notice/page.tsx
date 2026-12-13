import type { Metadata } from "next";
import { PageBanner } from "@/components/ui";
import { InnerLayout } from "@/components/Sidebar";
import { NoticeBoard } from "@/components/NoticeBoard";

export const metadata: Metadata = { title: "নোটিশ বোর্ড" };

export default function NoticePage() {
  return (
    <>
      <PageBanner title="নোটিশ বোর্ড" titleEn="Notice Board" text="সভা, নিয়োগ, প্রকল্প ও জরুরি ঘোষণাসমূহ।" crumbs={[{ label: "নোটিশ বোর্ড" }]} />
      <InnerLayout>
        <NoticeBoard />
      </InnerLayout>
    </>
  );
}
