import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getStaticPage, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Giới thiệu",
  description: `Giới thiệu {siteData.company.fullName}: đơn vị sản xuất và xuất nhập khẩu phân bón. {siteData.company.slogan}.`,
  path: "/gioi-thieu",
});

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
