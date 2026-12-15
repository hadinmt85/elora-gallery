import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import TrackOrderClient from "@/components/order/TrackOrderClient";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description: "وضعیت پردازش و ارسال سفارش خود را در ELORA GALLERY پیگیری کنید",
};

export default function TrackOrderPage() {
  return (
    <>
      <PageBanner
        title="پیگیری سفارش"
        description="با شماره پیگیری و موبایل ثبت سفارش، وضعیت مرسوله را ببینید"
        crumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "راهنمای خریداران" },
          { label: "پیگیری سفارش" },
        ]}
      />
      <TrackOrderClient />
    </>
  );
}
