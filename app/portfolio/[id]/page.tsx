import { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioItems } from "@/lib/data";
import PortfolioDetailClient from "./PortfolioDetailClient";
import { openGraphImage } from "@/lib/seo";

type Props = {
    params: Promise<{ id: string }>;
};

const projectSeo: Record<string, { title: string; description: string }> = {
    "fonsterputsning-gavle-lagenhet": {
        title: "Fönsterputsning i en lägenhet i Gävle",
        description:
            "Exempel på fönsterputsning i en lägenhet i Gävle, invändigt och utvändigt. Se bilder på rengöringen av glas, karmar och bågar.",
    },
    "flyttstadning-at-samarbetspartner": {
        title: "Flyttstädning i Ljusne",
        description:
            "Flyttstädning i Ljusne med fokus på kök, badrum, golv och ytor inför överlämning. Se bilder från det genomförda uppdraget.",
    },
    "flyttstadning-soderhamn-120kvm": {
        title: "Flyttstädning i Söderhamn – 120 kvm",
        description:
            "Komplett flyttstädning av en bostad på 120 kvm i Söderhamn, inklusive fönsterputsning. Se bilder från uppdraget.",
    },
    "akutstadning-jouruppdrag": {
        title: "Akutstädning i Gävleborg",
        description:
            "Akut städuppdrag i Gävleborg efter kaffestänk på väggar och andra ytor. Se bilder från rengöringsarbetet.",
    },
};

// Okända ID:n ger riktig 404 (inte 200 med "hittades inte"-text)
export const dynamicParams = false;

export function generateStaticParams() {
    return portfolioItems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const project = portfolioItems.find((p) => p.id === id);

    if (!project) {
        return {
            title: "Projektet hittades inte | Renovix",
            description:
                "Hittade inte det sökta referensprojektet hos Renovix.",
        };
    }

    const seo = projectSeo[id];
    const title = `${seo.title} | Renovix Nordic`;

    return {
        title: { absolute: title },
        description: seo.description,
        alternates: { canonical: `/portfolio/${id}` },
        openGraph: {
            title,
            description: seo.description,
            url: `/portfolio/${id}`,
            siteName: "Renovix Nordic",
            locale: "sv_SE",
            type: "article",
            images: [openGraphImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: seo.description,
            images: [openGraphImage.url],
        },
    };
}

export default async function Page({ params }: Props) {
    const { id } = await params;
    const project = portfolioItems.find((p) => p.id === id);
    if (!project) notFound();

    const url = `https://renovixnordic.se/portfolio/${id}`;
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Hem",
                item: "https://renovixnordic.se/",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Referenser",
                item: "https://renovixnordic.se/portfolio",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: project.title,
                item: url,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(structuredData).replace(
                        /</g,
                        "\\u003c",
                    ),
                }}
            />
            <PortfolioDetailClient />
        </>
    );
}
