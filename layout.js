export const metadata = {
  title: '朋友圈文案生成器',
  description: '导入素材，匹配风格，一键批量生成朋友圈',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
