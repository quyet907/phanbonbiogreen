import Link from "next/link";
import type { ArticleDetail } from "@/types/biogreen";

interface ArticleListProps {
  title: string;
  articles: ArticleDetail[];
}

export function ArticleList({ title, articles }: ArticleListProps) {
  return (
    <div className="center w-clear pb-14">
      <div className="title-main">
        <h1>{title}</h1>
      </div>

      <div className="wrap-news-grid">
        {articles.map((article) => (
          <article key={article.slug} className="news-card">
            <div className="news-img">
              <Link href={`/${article.slug}`} className="scale-img">
                <img
                  src={article.thumb}
                  alt={article.title}
                  loading="lazy"
                />
              </Link>
            </div>
            <div className="news-content">
              <p className="news-time">
                <span>{article.sectionTitle}</span>
                <span>{article.date}</span>
              </p>
              <h3 className="news-name">
                <Link
                  href={`/${article.slug}`}
                  className="text-split text-split-2"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="news-desc text-split text-split-2">
                {article.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
