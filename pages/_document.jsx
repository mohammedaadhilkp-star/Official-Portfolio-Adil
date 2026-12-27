import { Html, Head, Main, NextScript } from "next/document";
import pageSettings from "../components/page-settings.json";

export default function Document({ __NEXT_DATA__: { page } }) {
  const { bodyClass, scripts } = pageSettings[page] ?? { bodyClass: "", scripts: [] };

  return (
    <Html lang="en">
      <Head>
        <base href="/" />
      </Head>
      <body className={bodyClass || undefined}>
        <Main />
        {process.env.NODE_ENV !== "development" && scripts.map((src) => <script key={src} src={src} defer />)}
        <script dangerouslySetInnerHTML={{ __html: 'if (window.parent !== window && new URLSearchParams(location.search).has("editPreview")) { var s = document.createElement("script"); s.src = "/js/admin-preview.js"; document.head.append(s); }' }} />
        <NextScript />
      </body>
    </Html>
  );
}
