import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Posts",
}

const POST_IDS = ["1", "2", "3"] as const

export default function PostsPage() {
  return (
    <div>
      <main>
        <p>投稿一覧ページです。</p>
        <ul>
          {POST_IDS.map((id) => (
            <li key={id}>
              <Link href={`/posts/${id}`}>{`/posts/${id} を開く`}</Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}