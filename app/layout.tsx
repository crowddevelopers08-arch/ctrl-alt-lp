import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ClinicMaster - Fat Loss & Weight Management",
  description:
    "ClinicMaster is a responsive template for weight loss clinics, fat loss centers, obesity treatment, fitness coaches and wellness websites.",
      icons: {
    icon: [
      {
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "any",
      },
      {
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "icon",
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/ctrl-alt/app/layout.tsx",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration="manual";window.scrollTo(0,0)' }} />
        {children}
      </body>
    </html>
  );
}
