import { NextResponse } from "next/server";

import { getSecretLetterContent } from "@/features/secret-letter/server/secret-letter-content";
import {
  createSecretLetterSession,
  SECRET_LETTER_COOKIE,
  verifySecretLetterPassword,
} from "@/features/secret-letter/server/secret-letter-session";

export const runtime = "nodejs";

interface UnlockRequest {
  secretId?: unknown;
  password?: unknown;
}

export async function POST(
  request: Request,
) {
  try {
    const body =
      (await request.json()) as UnlockRequest;

    if (
      typeof body.secretId !== "string" ||
      typeof body.password !== "string"
    ) {
      return NextResponse.json(
        {
          message:
            "La solicitud no contiene los datos necesarios.",
        },
        {
          status: 400,
        },
      );
    }

    const content = getSecretLetterContent(
      body.secretId,
    );

    if (!content) {
      return NextResponse.json(
        {
          message:
            "No fue posible abrir la carta.",
        },
        {
          status: 404,
        },
      );
    }

    if (
      !verifySecretLetterPassword(
        body.password,
      )
    ) {
      await new Promise((resolve) =>
        setTimeout(resolve, 700),
      );

      return NextResponse.json(
        {
          message:
            "Esa no es la clave de nuestra historia.",
        },
        {
          status: 401,
        },
      );
    }

    const token =
      createSecretLetterSession(
        body.secretId,
      );

    const response = NextResponse.json(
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

    response.cookies.set({
      name: SECRET_LETTER_COOKIE,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure:
        process.env.NODE_ENV ===
        "production",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      {
        message:
          "No fue posible procesar la clave.",
      },
      {
        status: 400,
      },
    );
  }
}