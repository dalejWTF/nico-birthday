import "server-only";

import {
  createHash,
  createHmac,
  timingSafeEqual,
} from "node:crypto";

export const SECRET_LETTER_COOKIE =
  "secret-letter-session";

interface SecretLetterSession {
  secretId: string;
  expiresAt: number;
}

function getSessionSecret(): string {
  const secret =
    process.env.SECRET_LETTER_SESSION_SECRET;

  if (!secret) {
    throw new Error(
      "Falta configurar SECRET_LETTER_SESSION_SECRET",
    );
  }

  return secret;
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
}

export function verifySecretLetterPassword(
  candidate: string,
): boolean {
  const expected =
    process.env.SECRET_LETTER_PASSWORD;

  if (!expected) {
    throw new Error(
      "Falta configurar SECRET_LETTER_PASSWORD",
    );
  }

  const candidateHash = createHash("sha256")
    .update(candidate)
    .digest();

  const expectedHash = createHash("sha256")
    .update(expected)
    .digest();

  return timingSafeEqual(
    candidateHash,
    expectedHash,
  );
}

export function createSecretLetterSession(
  secretId: string,
  durationSeconds = 60 * 60,
): string {
  const session: SecretLetterSession = {
    secretId,
    expiresAt:
      Date.now() + durationSeconds * 1000,
  };

  const payload = Buffer.from(
    JSON.stringify(session),
  ).toString("base64url");

  const signature = signPayload(payload);

  return `${payload}.${signature}`;
}

export function verifySecretLetterSession(
  token: string,
): SecretLetterSession | null {
  try {
    const [payload, providedSignature] =
      token.split(".");

    if (!payload || !providedSignature) {
      return null;
    }

    const expectedSignature =
      signPayload(payload);

    const providedBuffer = Buffer.from(
      providedSignature,
      "base64url",
    );

    const expectedBuffer = Buffer.from(
      expectedSignature,
      "base64url",
    );

    if (
      providedBuffer.length !==
      expectedBuffer.length
    ) {
      return null;
    }

    if (
      !timingSafeEqual(
        providedBuffer,
        expectedBuffer,
      )
    ) {
      return null;
    }

    const session = JSON.parse(
      Buffer.from(
        payload,
        "base64url",
      ).toString("utf8"),
    ) as SecretLetterSession;

    if (
      typeof session.secretId !== "string" ||
      typeof session.expiresAt !== "number"
    ) {
      return null;
    }

    if (Date.now() >= session.expiresAt) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}