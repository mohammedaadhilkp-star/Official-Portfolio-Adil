import "../components/admin/login.css";
import "../components/admin/dashboard.css";
import "../components/admin/editor.css";
import { useEffect } from "react";
import { useRouter } from "next/router";
import pageSettings from "../components/page-settings.json";

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();

  useEffect(() => {
    // In development, let React hydrate before the existing scripts update the DOM.
    if (process.env.NODE_ENV !== "development") return;
    const { scripts } = pageSettings[pathname] ?? { scripts: [] };
    for (const src of scripts) {
      if (document.querySelector(`script[data-portfolio-src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.dataset.portfolioSrc = src;
      script.src = src;
      script.async = false;
      document.body.append(script);
    }
  }, [pathname]);

  return <Component {...pageProps} />;
}
