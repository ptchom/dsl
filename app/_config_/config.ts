import path from "path";

const host: string = process.env.NEXT_PUBLIC_HOST || "localhost";
const mode: string = process.env.NEXT_PUBLIC_MODE || "PROD";

export const mainUrl =
  mode === "PROD" ? "https://dsl.by" : `http://${host}:3000`;

// Content
export const CONTENT_DIRECTORY = path.join(process.cwd(), "__content_src");
export const PUBLIC_CONTENT_DIRECTORY = path.join(process.cwd(), "public");
export const IMAGES_DIRECTORY = "images";

// ADS
export const googleTagManager: string = process.env
  .NEXT_PUBLIC_GOOGLE_TAG_MANAGER as string;
export const googleAdsense: string =
  (process.env.NEXT_PUBLIC_GOOGLE_ADSENSE as string) || "test";

export const googleAnalyticsDSL: string = "G-8FQ29RSTVE";
// Год основания
export const founderYear: number = 2010;
