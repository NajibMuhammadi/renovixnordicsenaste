import { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import { openGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Städreferenser i Gävleborg",
    description:
        "Se bilder och detaljer från utförda uppdrag med flyttstädning, fönsterputs och akutstädning i Gävle, Ljusne och Söderhamn.",
    alternates: { canonical: "/portfolio" },
    openGraph: {
        title: "Städreferenser i Gävleborg | Renovix Nordic",
        description:
            "Se bilder och detaljer från utförda uppdrag med flyttstädning, fönsterputs och akutstädning i Gävle, Ljusne och Söderhamn.",
        url: "/portfolio",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Städreferenser i Gävleborg | Renovix Nordic",
        description:
            "Se bilder och detaljer från utförda uppdrag med flyttstädning, fönsterputs och akutstädning i Gävle, Ljusne och Söderhamn.",
        images: [openGraphImage.url],
    },
};

export default function Page() {
    return <PortfolioClient />;
}
