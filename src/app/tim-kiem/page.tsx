import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { SearchClient } from "@/components/sites/biogreen/SearchClient";
import { siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: "Tìm kiếm",
  robots: { index: false, follow: true },
};

export default function TimKiemPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Tìm kiếm" }]} />
      <Suspense
        fallback={
          <div className="center py-12 text-center text-gray-500">
            Đang tìm kiếm...
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </>
  );
}
