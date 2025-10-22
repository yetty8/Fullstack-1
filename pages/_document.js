// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <title>🌍 World Map Game – Yetty Dev</title>
        <meta name="description" content="An interactive world map game where you identify countries!" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
