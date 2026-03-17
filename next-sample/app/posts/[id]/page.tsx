import type { Metadata } from "next"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }]
}

export const metadata: Metadata = {
  title: "Posts",
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <main>
        <p>このページは静的サイト生成によってビルド時に生成されたページです。</p>
        <p>{`posts/${id} に対応するページです`}</p>
      </main>
    </div>
  )
}