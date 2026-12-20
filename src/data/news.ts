export interface NewsPost {
  title: string;
  link: string;
  creator: string;
  text: string;
}

const TOTAL_PAGES = 7;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loadNews(page: number, pageSize: number): Promise<NewsPost[]> {
  const startIndex = ((page - 1) % TOTAL_PAGES) * pageSize;
  const response = await fetch('/assets/data/news.json');
  const news: NewsPost[] = await response.json();
  await delay(1500);
  return news.splice(startIndex, pageSize);
}
