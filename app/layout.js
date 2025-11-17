import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Yonathan Efur",
  description: "Technical Product Documentation, AI Integration & Support",
};

export default function RootLayout({ children }) {
  // Default LIGHT on first paint; only enable dark if explicitly saved.
  // (If you want to ALWAYS start light even when saved 'dark', see the comment below.)
  const themeInit = `
    (function () {
      try {
        var c = document.documentElement.classList;
        var t = localStorage.getItem('theme'); // 'dark' | 'light' | null
        if (t === 'dark') { c.add('dark'); } else { c.remove('dark'); } // default light
      } catch (e) {}
    })();
  `;

  // To ALWAYS start light (ignoring saved 'dark'), swap the block above with:
  // const themeInit = "(function(){try{document.documentElement.classList.remove('dark');}catch(e){}})();";

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Execute before anything hydrates or paints */}
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
      </head>
      <body className="bg-app text-app antialiased">{children}</body>
    </html>
  );
}