import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-pattern flex min-h-screen items-center justify-center px-4 text-center text-white">
      <div>
        <div className="font-head text-7xl font-bold text-gold-light">৪০৪</div>
        <h1 className="!text-white">পাতাটি খুঁজে পাওয়া যায়নি</h1>
        <p className="text-[#d7e3da]">আপনি যে পাতাটি খুঁজছেন সেটি সরানো হয়েছে বা বিদ্যমান নেই।</p>
        <Link href="/" className="btn btn-gold mt-3">হোমপেজে ফিরুন</Link>
      </div>
    </div>
  );
}
