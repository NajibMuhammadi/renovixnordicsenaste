import { Metadata } from "next";
import HomeClient from "./HomeClient";
import { openGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
    title: {
        absolute: "Städfirma i Gävle | Renovix Nordic",
    },
    description:
        "Städhjälp för hem och företag i Gävle: hemstädning, flyttstädning, storstädning och kontorsstädning. Vi hjälper även kunder i Sandviken.",
    alternates: { canonical: "/" },
    openGraph: {
        title: "Städfirma i Gävle | Renovix Nordic",
        description:
            "Städhjälp för hem och företag i Gävle: hemstädning, flyttstädning, storstädning och kontorsstädning. Vi hjälper även kunder i Sandviken.",
        url: "https://renovixnordic.se",
        siteName: "Renovix Nordic",
        locale: "sv_SE",
        type: "website",
        images: [openGraphImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "Städfirma i Gävle | Renovix Nordic",
        description:
            "Städhjälp för hem och företag i Gävle: hemstädning, flyttstädning, storstädning och kontorsstädning. Vi hjälper även kunder i Sandviken.",
        images: [openGraphImage.url],
    },
};

export default function Page() {
    return <HomeClient />;
}
