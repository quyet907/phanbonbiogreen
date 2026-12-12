import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/sites/biogreen/Breadcrumbs";
import { ContactFormClient } from "@/components/sites/biogreen/ContactFormClient";
import { siteData } from "@/lib/biogreen";

export const metadata: Metadata = pageMeta({
  title: "Liên hệ",
  description: `Liên hệ {siteData.company.brand}: {siteData.company.address}. Hotline {siteData.company.hotline}, email {siteData.company.email}.`,
  path: "/lien-he",
});

export default function LienHePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Liên hệ" }]} />
      <div className="center w-clear pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="contact-panel">
            <h1 className="text-xl font-bold uppercase mb-6 text-[#212529]">
              Gửi thắc mắc cho chúng tôi
            </h1>
            <ContactFormClient />
          </div>

          <div className="contact-panel">
            <h2 className="text-xl font-bold uppercase mb-6 text-[#212529]">
              Thông tin về {siteData.company.fullName}
            </h2>
            {siteData.contact.infoHtml ? (
              <div
                className="content text-sm text-gray-700"
                dangerouslySetInnerHTML={{ __html: siteData.contact.infoHtml }}
              />
            ) : (
              <div className="space-y-3 text-sm text-gray-700">
                <p>Địa chỉ: {siteData.company.footerAddress}</p>
                <p>
                  Địa chỉ văn phòng đại diện: {siteData.company.repOffice}
                </p>
                <p>Hotline: {siteData.company.hotline}</p>
                <p>Email: {siteData.company.email}</p>
                <p>Website: {siteData.company.website}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
