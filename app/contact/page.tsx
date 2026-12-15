import { Metadata } from "next";
import ContactClient from "./ContactClient";
import { openGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Kostnadsfri offert på städning",
    description:
        "Beskriv vad du behöver hjälp med så återkommer vi med en offert. Vi hjälper hem och företag i Gävle, Sandviken och Gävleborg.",
    alternates: { canonical: "/contact" },
    openGraph: {
        title: "Kostnadsfri offert på städning | Renovix Nordic",
        description:
            "Beskriv vad du behöver hjälp med så återkommer vi med en offert. Vi hjälper hem och företag i Gävle, Sandviken och Gävleborg.",
        url: "/contact",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Kostnadsfri offert på städning | Renovix Nordic",
        description:
            "Beskriv vad du behöver hjälp med så återkommer vi med en offert. Vi hjälper hem och företag i Gävle, Sandviken och Gävleborg.",
        images: [openGraphImage.url],
    },
};

export default function Page() {
    return <ContactClient />;
}
