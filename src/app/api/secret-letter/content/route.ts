import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { getSecretLetterContent } from "@/features/secret-letter/server/secret-letter-content";
import {
  SECRET_LETTER_COOKIE,
  verifySecretLetterSession,
} from "@/features/secret-letter/server/secret-letter-session";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
) {
  const secretId =
    request.nextUrl.searchParams.get(
      "secretId",
    );

  if (!secretId) {
    return NextResponse.json(
      {
        message:
          "No se indicó la carta.",
      },
      {
        status: 400,
      },
    );
  }

  const token = request.cookies.get(
    SECRET_LETTER_COOKIE,
  )?.value;

  if (!token) {
    return NextResponse.json(
      {
        unlocked: false,
      },
      {
        status: 401,
      },
    );
  }

  const session =
    verifySecretLetterSession(token);

  if (
    !session ||
    session.secretId !== secretId
  ) {
    return NextResponse.json(
      {
        unlocked: false,
      },
      {
        status: 401,
      },
    );
  }

  const content =
    getSecretLetterContent(secretId);

  if (!content) {
    return NextResponse.json(
      {
        message:
          "La carta no fue encontrada.",
      },
      {
        status: 404,
      },
    );
  }

  return NextResponse.json(
    {
      unlocked: true,
      content,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}