import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getStaticPage, siteData } from "@/lib/biogreen";

export const metadata: Metadata = {
  title: `Giới thiệu | ${siteData.company.fullName}`,
};

export default function GioiThieuPage() {
  const page = getStaticPage("gioi-thieu");
  return (
    <>
      <Breadcrumbs items={[{ label: "Giới thiệu" }]} />
      <div className="center w-clear pb-14">
        <div className="title-main">
          <h1>Giới thiệu</h1>
        </div>
        {page?.contentHtml && (
          <div
            className="content w-clear"
            dangerouslySetInnerHTML={{ __html: page.contentHtml }}
          />
        )}
      </div>
    </>
  );
}
