import { assets, site } from "@/data/content";

export function Floaters() {
  return (
    <div className="pointer-events-none fixed right-3 bottom-24 z-50 flex flex-col items-end gap-2">
      <a className="pointer-events-auto" href={`tel:${site.hotlineDigits}`} title="Gọi điện">
        <img src={assets.phoneFloat} alt="Gọi điện" className="h-12 w-12" />
      </a>
      <a className="pointer-events-auto" href={`sms:${site.hotlineDigits}`} title="Nhắn tin">
        <img src={assets.smsFloat} alt="SMS" className="h-12 w-12" />
      </a>
      <a
        className="pointer-events-auto"
        href="https://maps.google.com/?q=412+Nguyen+Thi+Minh+Khai+Ho+Chi+Minh"
        target="_blank"
        rel="noreferrer"
        title="Chỉ đường"
      >
        <img src={assets.mapFloat} alt="Chỉ đường" className="h-12 w-12" />
      </a>
      <a className="pointer-events-auto" href={site.zalo} target="_blank" rel="noreferrer" title="Zalo">
        <img src={assets.zaloBtn} alt="Zalo" className="h-12 w-12" />
      </a>
      <a
        className="pointer-events-auto"
        href={`https://m.me/`}
        target="_blank"
        rel="noreferrer"
        title="Messenger"
      >
        <img src={assets.messBtn} alt="Messenger" className="h-12 w-12" />
      </a>
    </div>
  );
}
