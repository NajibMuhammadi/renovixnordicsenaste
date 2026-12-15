import { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import ServiceDetailPage from "./ServiceClient";
import { openGraphImage } from "@/lib/seo";

type Props = {
    params: Promise<{ id: string }>;
};

const serviceSeo: Record<string, { title: string; description: string }> = {
    flyttstadning: {
        title: "Flyttstädning i Gävle",
        description:
            "Flyttstädning inför överlämning av bostaden, utförd enligt en tydlig checklista. Städgaranti gäller enligt villkoren vid anmärkning efter besiktning.",
    },
    hemstadning: {
        title: "Hemstädning i Gävle",
        description:
            "Återkommande hemstädning varje vecka, varannan vecka eller efter behov. Vi anpassar upplägget efter bostaden och din vardag.",
    },
    storstadning: {
        title: "Storstädning i Gävle",
        description:
            "Grundlig städning av hemmet med extra fokus på kök, badrum och ytor som ofta inte hinns med i vardagen. Omfattningen anpassas efter hemmet.",
    },
    kontorsstadning: {
        title: "Kontorsstädning för företag",
        description:
            "Återkommande städning för kontor och arbetsplatser. Vi planerar omfattning och tider tillsammans med verksamheten i Gävle och Sandviken.",
    },
    fonsterputsning: {
        title: "Fönsterputsning i Gävle",
        description:
            "Fönsterputsning för villa och lägenhet med glas, karmar och fönsterbleck enligt överenskommen omfattning. Vi tar med utrustningen.",
    },
    trappstadning: {
        title: "Trappstädning i Gävle för BRF",
        description:
            "Återkommande städning av trapphus, entréer och andra gemensamma ytor. Upplägget anpassas efter fastighetens storlek och önskade schema.",
    },
    bortforsling: {
        title: "Bortforsling av möbler och grovsopor",
        description:
            "Vi hämtar, lastar och transporterar möbler och grovsopor i Gävle med omnejd. Offerten baseras på mängd och avstånd.",
    },
    grasklippning: {
        title: "Gräsklippning i Gävle",
        description:
            "Regelbunden eller enstaka gräsklippning med upplägg efter gräsmattans storlek och säsong. Vi hjälper även till med kanter enligt överenskommelse.",
    },
};

// Okända ID:n ger riktig 404 (inte 200 med "hittades inte"-text)
export const dynamicParams = false;

export function generateStaticParams() {
    return services.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const service = services.find((s) => s.id === id);

    if (!service) {
        return {
            title: "Tjänsten hittades inte | Renovix",
            description: "Hittade inte den sökta städtjänsten hos Renovix.",
        };
    }

    const seo = serviceSeo[id];
    const title = `${seo.title} | Renovix Nordic`;

    return {
        title: { absolute: title },
        description: seo.description,
        alternates: { canonical: `/services/${id}` },
        openGraph: {
            title,
            description: seo.description,
            url: `/services/${id}`,
            siteName: "Renovix Nordic",
            locale: "sv_SE",
            type: "website",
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
    const service = services.find((s) => s.id === id);
    if (!service) notFound();

    const seo = serviceSeo[id];
    const url = `https://renovixnordic.se/services/${id}`;
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "@id": `${url}#service`,
                name: service.title.split(" | ")[0],
                description: seo.description,
                serviceType: service.title.split(" | ")[0],
                provider: { "@id": "https://renovixnordic.se/#business" },
                areaServed: [
                    { "@type": "City", name: "Gävle" },
                    { "@type": "City", name: "Sandviken" },
                    { "@type": "AdministrativeArea", name: "Gävleborg" },
                ],
                url,
            },
            {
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
                        name: "Tjänster",
                        item: "https://renovixnordic.se/tjanster",
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: service.title.split(" | ")[0],
                        item: url,
                    },
                ],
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
            <ServiceDetailPage />
        </>
    );
}
