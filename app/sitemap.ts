import { MetadataRoute } from "next";
import { portfolioItems, services } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://renovixnordic.se";

    const serviceUrls = services.map((service) => ({
        url: `${baseUrl}/services/${service.id}`,
    }));

    const portfolioUrls = portfolioItems.map((item) => ({
        url: `${baseUrl}/portfolio/${item.id}`,
    }));

    return [
        { url: baseUrl },
        { url: `${baseUrl}/tjanster` },
        { url: `${baseUrl}/priser` },
        { url: `${baseUrl}/contact` },
        ...serviceUrls,
        { url: `${baseUrl}/portfolio` },
        ...portfolioUrls,
    ];
}
