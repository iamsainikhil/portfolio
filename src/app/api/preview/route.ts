import type { NextRequest } from "next/server";
import { redirectToPreviewURL } from "@prismicio/next";
import {
  createPrismicClient,
  linkResolver,
} from "@/lib/prismic/client";

export async function GET(request: NextRequest) {
  return redirectToPreviewURL({
    client: createPrismicClient(),
    request,
    linkResolver,
  });
}
