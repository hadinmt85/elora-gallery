import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import AccountClient from "@/components/account/AccountClient";

export const metadata: Metadata = {
  title: "حساب کاربری",
  description: "ورود، ثبت نام و پیگیری سفارش در ELORA GALLERY",
};

export default function AccountPage() {
  return (
    <>
      <PageBanner
        title="حساب کاربری"
        description="ورود، ثبت نام و مدیریت سفارش‌های شما در ELORA GALLERY"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "حساب کاربری" }]}
      />
      <AccountClient />
    </>
  );
}
