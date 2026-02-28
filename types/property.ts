export interface Property {
  id: string;
  slug: string;
  title: string;
  city: "Banjarmasin" | "Banjarbaru";
  price: number;
  type: "jual" | "sewa";
  bedrooms: number;
  bathrooms: number;
  landSize: number;
  buildingSize: number;
  featured: boolean;
  images: string[];
  description: string;
  locationEmbedUrl: string;
}
