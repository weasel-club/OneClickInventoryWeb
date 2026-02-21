import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { getPageMap } from 'nextra/page-map'
import type { ReactNode } from 'react'
import './globals.css'

const navbar = (
  <Navbar logo={<b>One Click Inventory</b>} projectLink="https://goorm.booth.pm/" />
)

const footer = <Footer>One Click Inventory Docs</Footer>

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" dir="ltr" suppressHydrationWarning>
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://goorm.booth.pm/"
          footer={footer}
          darkMode={false}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          toc={{ float: true }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
