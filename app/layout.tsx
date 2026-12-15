import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { openGraphImage } from "@/lib/seo";
// @ts-ignore
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
});

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-display",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://renovixnordic.se"),
    title: {
        default: "Renovix Nordic | Städning i Gävle och Gävleborg",
        template: "%s | Renovix Nordic",
    },
    description:
        "Städhjälp för hem och företag i Gävle och Gävleborg. Se våra tjänster, priser och referensuppdrag.",
    authors: [{ name: "Renovix Nordic" }],
    creator: "Renovix Nordic",
    publisher: "Renovix Nordic",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        title: "Renovix Nordic | Städning i Gävle och Gävleborg",
        description:
            "Städning för hem och företag i Gävle och Gävleborg. Läs om våra tjänster, priser och genomförda uppdrag.",
        url: "https://renovixnordic.se",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Renovix Nordic | Städning i Gävle och Gävleborg",
        description:
            "Städning för hem och företag i Gävle och Gävleborg. Läs om våra tjänster, priser och genomförda uppdrag.",
        images: [openGraphImage.url],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export const viewport: Viewport = {
    themeColor: "#1e3a5f",
    width: "device-width",
    initialScale: 1,
};

import { QuoteModalProvider } from "@/lib/QuoteModalContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://renovixnordic.se/#business",
    name: "Renovix Nordic",
    url: "https://renovixnordic.se",
    telephone: "+46760368628",
    email: "info@renovixnordic.se",
    description:
        "Städning och fastighetsservice i Gävle, Sandviken och Gävleborg.",
    sameAs: [
        "https://www.instagram.com/renovixnordic",
        "https://www.facebook.com/1101739859679132",
    ],
    areaServed: [
        { "@type": "City", name: "Gävle" },
        { "@type": "City", name: "Sandviken" },
        { "@type": "AdministrativeArea", name: "Gävleborg" },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="sv"
            className={`${inter.variable} ${outfit.variable} ${playfair.variable}`}
            style={{ scrollBehavior: "smooth" }}
        >
            <body
                className="font-sans antialiased bg-white dark:bg-[#0a111a] transition-colors duration-300"
                suppressHydrationWarning
            >
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=AW-18137050699"
                    strategy="afterInteractive"
                />
                <Script id="google-ads-tag" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'AW-18137050699');
                    `}
                </Script>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(organizationSchema),
                    }}
                />
                <ThemeProvider>
                    <QuoteModalProvider>
                        <Header />
                        <main id="main-content">{children}</main>
                        <Footer />
                    </QuoteModalProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
