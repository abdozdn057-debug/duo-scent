import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export interface OrderItemPayload {
  productId: number;
  slug: string;
  name: string;
  brand: string;
  priceMad: number;
  quantity: number;
  imagePrimary: string;
  volumeMl: number;
}

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  gender: text("gender").notNull(), // "Homme" | "Femme" | "Unisex"
  priceMad: integer("price_mad").notNull(),
  originalPriceMad: integer("original_price_mad").notNull(),
  discountPercent: integer("discount_percent").notNull(),
  volumeMl: integer("volume_ml").notNull().default(100),
  concentration: text("concentration").notNull().default("Eau de Parfum"),
  shortTagline: text("short_tagline").notNull(),
  description: text("description").notNull(),
  notesTags: jsonb("notes_tags").$type<string[]>().notNull(), // ["Oud", "Vanille", "Ambre", "Boisé", "Floral", "Frais"]
  topNotes: text("top_notes").notNull(),
  heartNotes: text("heart_notes").notNull(),
  baseNotes: text("base_notes").notNull(),
  imagePrimary: text("image_primary").notNull(),
  imageSecondary: text("image_secondary").notNull(),
  backdropTone: text("backdrop_tone").notNull().default("light"), // "light" | "dark"
  isBestSeller: boolean("is_best_seller").notNull().default(true),
  isNewArrival: boolean("is_new_arrival").notNull().default(false),
  stock: integer("stock").notNull().default(25),
  rating: text("rating").notNull().default("4.9"),
  reviewCount: integer("review_count").notNull().default(120),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  items: jsonb("items").$type<OrderItemPayload[]>().notNull(),
  subtotalMad: integer("subtotal_mad").notNull(),
  shippingMad: integer("shipping_mad").notNull(),
  totalMad: integer("total_mad").notNull(),
  paymentMethod: text("payment_method").notNull().default("COD"),
  status: text("status").notNull().default("confirmée"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productSlug: text("product_slug").notNull(),
  author: text("author").notNull(),
  city: text("city"),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
