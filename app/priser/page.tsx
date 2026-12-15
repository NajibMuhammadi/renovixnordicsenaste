import { Metadata } from "next";
import PrislistaClient from "./PrislistaClient";
import { openGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Priser på städning i Gävle",
    description:
        "Se priser för hemstädning, flyttstädning, storstädning och fönsterputs. Privatpriser visas inklusive moms efter 50 % RUT-avdrag.",
    openGraph: {
        title: "Priser på städning i Gävle | Renovix Nordic",
        description:
            "Se priser för hemstädning, flyttstädning, storstädning och fönsterputs. Privatpriser visas inklusive moms efter 50 % RUT-avdrag.",
        url: "/priser",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    alternates: { canonical: "/priser" },
    twitter: {
        card: "summary_large_image",
        title: "Priser på städning i Gävle | Renovix Nordic",
        description:
            "Se priser för hemstädning, flyttstädning, storstädning och fönsterputs. Privatpriser visas inklusive moms efter 50 % RUT-avdrag.",
        images: [openGraphImage.url],
    },
};

export default function PrislistaPage() {
    return <PrislistaClient />;
}
