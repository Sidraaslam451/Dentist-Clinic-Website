import { describe, expect, it } from "vitest";

process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
process.env.TURNSTILE_SECRET_KEY = "test-secret";

const { POST } = await import("@/app/api/booking/route");

const ORIGIN = "http://localhost:3000";
let counter = 0;

function makeRequest(options: {
  origin?: string | null;
  contentType?: string;
  body?: unknown;
  ip?: string;
}) {
  counter += 1;
  const headers: Record<string, string> = {
    "content-type": options.contentType ?? "application/json",
    "x-forwarded-for": options.ip ?? `10.0.0.${counter}`,
  };
  if (options.origin !== null) headers.origin = options.origin ?? ORIGIN;

  return new Request("http://localhost:3000/api/booking", {
    method: "POST",
    headers,
    body:
      typeof options.body === "string"
        ? options.body
        : JSON.stringify(options.body ?? {}),
  });
}

describe("POST /api/booking", () => {
  it("rejects a request with no Origin", async () => {
    const response = await POST(makeRequest({ origin: null }));
    expect(response.status).toBe(403);
  });

  it("rejects a request from another site", async () => {
    const response = await POST(makeRequest({ origin: "https://evil.example" }));
    expect(response.status).toBe(403);
  });

  it("rejects a body that is not JSON", async () => {
    const response = await POST(makeRequest({ contentType: "text/plain" }));
    expect(response.status).toBe(415);
  });

  it("asks for the security check when the token is missing", async () => {
    const response = await POST(
      makeRequest({ body: { name: "Test", phone: "0300123456" } })
    );
    expect(response.status).toBe(400);
  });

  it("quietly accepts bots that fill the hidden field, without sending anything", async () => {
    const response = await POST(
      makeRequest({
        body: { name: "Bot", phone: "0300123456", website: "spam.example" },
      })
    );
    expect(response.status).toBe(200);
  });

  it("limits too many requests from one address", async () => {
    const ip = "203.0.113.9";
    const statuses: number[] = [];
    for (let i = 0; i < 6; i += 1) {
      const response = await POST(
        makeRequest({ ip, body: { name: "A", phone: "abc" } })
      );
      statuses.push(response.status);
    }
    expect(statuses[5]).toBe(429);
  });
});