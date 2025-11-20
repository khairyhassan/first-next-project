
import Link from 'next/link';

export const metadata = {
  title:'article page'
}

export default function ArticlesPage() {
  return (
    <div>
      <h1>Articles page</h1>
      <Link href="/articles/featuredArticles">featuredArticles</Link>   
    </div>
  )
}