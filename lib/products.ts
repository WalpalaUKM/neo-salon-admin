export type ProductStatus = "ACTIVE" | "INACTIVE";

export type MediaType = "IMAGE" | "VIDEO";

export interface Media {
  Id: string;
  url: string;
  type: MediaType;
  productId: string;
}

export interface Product {
  Id: string;
  sku: string;
  name: string;
  altName: string[];
  description: string;
  stock: number;
  price: number;
  compareAtPrice: number | null;
  brand: string | null;
  category: string | null;
  productStatus: ProductStatus;
  media: Media[];
  rating: number | null;
}

export const products: Product[] = [
  {
    Id: "550e8400-e29b-41d4-a716-446655440001",
    sku: "NEO-SHP-001",
    name: "Moroccan Argan Oil Hydrating Shampoo",
    altName: ["Argan Shampoo", "Hydrating Hair Wash"],
    description:
      "Sulfate-free daily cleanser infused with cold-pressed Moroccan argan oil to restore moisture, softness, and natural shine.",
    stock: 42,
    price: 28.0,
    compareAtPrice: 34.0,
    brand: "Neo Botanics",
    category: "Hair Care",
    productStatus: "ACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440101",
        url: "/images/products/argan-shampoo.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440001",
      },
    ],
    rating: 4.8,
  },
  {
    Id: "550e8400-e29b-41d4-a716-446655440002",
    sku: "NEO-MSK-002",
    name: "Keratin Deep Repair Hair Mask",
    altName: ["Keratin Mask", "Protein Treatment"],
    description:
      "Intensive salon conditioning treatment formulated with hydrolyzed keratin to strengthen damaged strands and tame frizz.",
    stock: 18,
    price: 36.5,
    compareAtPrice: 45.0,
    brand: "Velvet Strand",
    category: "Hair Care",
    productStatus: "ACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440102",
        url: "/images/products/keratin-mask.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440002",
      },
    ],
    rating: 4.9,
  },
  {
    Id: "550e8400-e29b-41d4-a716-446655440003",
    sku: "NEO-SRM-003",
    name: "Botanical Silk Shine Hair Serum",
    altName: ["Silk Serum", "Anti-Frizz Hair Oil"],
    description:
      "Lightweight finishing serum that seals split ends, protects against heat styling up to 230°C, and leaves a mirror-like gloss.",
    stock: 30,
    price: 32.0,
    compareAtPrice: null,
    brand: "Neo Botanics",
    category: "Hair Care",
    productStatus: "ACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440103",
        url: "/images/products/silk-serum.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440003",
      },
    ],
    rating: 4.7,
  },
  {
    Id: "550e8400-e29b-41d4-a716-446655440004",
    sku: "NEO-DRY-004",
    name: "Pro Ionic Salon Hair Dryer",
    altName: ["Ionic Blow Dryer", "Salon Dryer"],
    description:
      "High-velocity brushless motor hair dryer with negative-ion conditioning for fast drying time and smooth salon blowouts.",
    stock: 9,
    price: 149.0,
    compareAtPrice: 179.0,
    brand: "Leo Pro",
    category: "Tools",
    productStatus: "ACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440104",
        url: "/images/products/ionic-dryer.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440004",
      },
    ],
    rating: 4.9,
  },
  {
    Id: "550e8400-e29b-41d4-a716-446655440005",
    sku: "NEO-CLY-005",
    name: "Matte Texture Hair Styling Clay",
    altName: ["Matte Clay", "Texture Wax"],
    description:
      "Pliable kaolin styling clay offering medium-to-strong reworkable hold with a clean, zero-shine natural finish.",
    stock: 25,
    price: 24.0,
    compareAtPrice: 28.0,
    brand: "Leo Pro",
    category: "Styling",
    productStatus: "ACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440105",
        url: "/images/products/matte-clay.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440005",
      },
    ],
    rating: 4.6,
  },
  {
    Id: "550e8400-e29b-41d4-a716-446655440006",
    sku: "NEO-TON-006",
    name: "Rosemary & Mint Scalp Revitalizing Tonic",
    altName: ["Scalp Tonic", "Rosemary Mist"],
    description:
      "Cooling botanical leave-in scalp mist blended with rosemary extract and peppermint oil to refresh and balance the scalp.",
    stock: 0,
    price: 26.0,
    compareAtPrice: null,
    brand: "Neo Botanics",
    category: "Scalp Care",
    productStatus: "INACTIVE",
    media: [
      {
        Id: "660e8400-e29b-41d4-a716-446655440106",
        url: "/images/products/scalp-tonic.jpg",
        type: "IMAGE",
        productId: "550e8400-e29b-41d4-a716-446655440006",
      },
    ],
    rating: 4.5,
  },
];
