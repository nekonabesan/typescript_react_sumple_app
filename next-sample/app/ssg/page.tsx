import type { Metadata } from "next"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Static Site Generation Page",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function SSGPage() {
  const timestamp = new Date().toLocaleString("ja-JP")
  const message = `${timestamp} にページがビルド時に生成されました。`

  return (
    <div>
      <main>
        <p>このページは静的サイト生成によってビルド時に生成されたページです。</p>
        <p>{message}</p>
      </main>
    </div>
  )
}