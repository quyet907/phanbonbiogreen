import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { getStaticPage, siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Giới thiệu",
  description: `${siteData.company.fullName} cung cấp phân bón và giải pháp dinh dưỡng cây trồng với phương châm “Đồng hành cùng nhà nông Việt”.`,
  path: "/gioi-thieu",
});

export default function GioiThieuPage() {
  const page = getStaticPage("gioi-thieu");
  const { company } = siteData;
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
        <section className="content mt-8 rounded-xl border border-sky-100 bg-sky-50 p-5">
          <h2 className="!mt-0">Thông tin công ty</h2>
          <p><strong>{company.fullName}</strong></p>
          <ul>
            <li>Trụ sở: {company.address}</li>
            <li>Văn phòng đại diện: {company.repOffice}</li>
            <li>Hotline: <a href={`tel:${company.hotlineTel}`}>{company.hotline}</a></li>
            <li>Email: <a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li>Website: {company.website}</li>
          </ul>
        </section>
        <p className="mt-5 font-bold text-[#075c9f]">
          ASANZO – CHẤT LƯỢNG TẠO NIỀM TIN – UY TÍN TẠO THƯƠNG HIỆU – ĐỒNG HÀNH CÙNG NHÀ NÔNG.
        </p>
      </div>
    </>
  );
}
