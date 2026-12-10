export function ArticleBody({ text }: { text: string }) {
  const blocks = text
    .replace(/\r/g, "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !isNavNoise(line));

  return (
    <div className="mx-auto max-w-[900px] space-y-4 px-4 py-10 text-[15px] leading-7 text-neutral-700">
      {blocks.map((line, index) => {
        if (/^\d+\./.test(line) || line.startsWith("###")) {
          return (
            <h2 key={index} className="pt-2 font-heading text-lg font-extrabold text-brand">
              {line.replace(/^###H\d###\s*/, "").replace(/^###\s*/, "")}
            </h2>
          );
        }
        if (line.startsWith("- ")) {
          return (
            <p key={index} className="pl-4">
              {line}
            </p>
          );
        }
        return <p key={index}>{line}</p>;
      })}
    </div>
  );
}

function isNavNoise(line: string) {
  const noise = [
    "Trang chủ",
    "Giới thiệu",
    "Sản phẩm",
    "Dịch vụ",
    "Tuyển dụng",
    "Tin tức",
    "Liên hệ",
    "Phân NPK",
    "Phân Hữu Cơ",
    "Phân Trung Vi Lượng",
    "Phân Sinh học",
    "Fanpage",
    "Các chính sách",
    "Thông tin liên hệ",
    "Design by",
    "Gửi thắc mắc",
    "Vui lòng nhập",
  ];
  if (line.length < 40 && noise.some((item) => line === item || line.startsWith(item))) {
    return true;
  }
  if (line.includes("0934954145") && line.length < 20) return true;
  if (line.startsWith("http://phanbonbiogreen.com")) return true;
  return false;
}
