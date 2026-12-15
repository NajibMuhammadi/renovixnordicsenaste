import { Metadata } from "next";
import TjansterClient from "./TjansterClient";
import { openGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Städtjänster i Gävle",
    description:
        "Jämför tjänster för hem och företag – från återkommande hemstädning till flyttstädning, fönsterputs och trappstädning.",
    alternates: { canonical: "/tjanster" },
    openGraph: {
        title: "Städtjänster i Gävle | Renovix Nordic",
        description:
            "Jämför tjänster för hem och företag – från återkommande hemstädning till flyttstädning, fönsterputs och trappstädning.",
        url: "/tjanster",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Städtjänster i Gävle | Renovix Nordic",
        description:
            "Jämför tjänster för hem och företag – från återkommande hemstädning till flyttstädning, fönsterputs och trappstädning.",
        images: [openGraphImage.url],
    },
};

export default function ServicesPage() {
    return <TjansterClient />;
}
