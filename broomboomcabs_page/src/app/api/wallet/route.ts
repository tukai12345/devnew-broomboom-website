import { NextRequest, NextResponse } from "next/server";

const LOCAL_BACKEND_URL = "http://localhost:5004/api/wallet";
const PROD_BACKEND_URL = "https://www.broomboomcabs.com/new-api/api/wallet";

async function proxyRequest(url: string, init?: RequestInit, timeoutMs = 4000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const queryStr = url.searchParams.toString();
    const suffix = queryStr ? `?${queryStr}` : "";

    try {
      const localRes = await proxyRequest(`${LOCAL_BACKEND_URL}${suffix}`, { method: "GET" }, 3000);
      const data = await localRes.json().catch(() => ({}));
      if (localRes.ok) {
        return NextResponse.json(data, { status: 200 });
      }
      if (localRes.status >= 400 && localRes.status < 500) {
        return NextResponse.json(data, { status: localRes.status });
      }
    } catch {
      // Local backend unavailable; try production backend
    }

    const prodRes = await proxyRequest(`${PROD_BACKEND_URL}${suffix}`, { method: "GET" }, 5000);
    const prodData = await prodRes.json().catch(() => ({}));
    return NextResponse.json(prodData, { status: prodRes.status });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to fetch wallet" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const headers = {
      "Content-Type": "application/json",
      "X-Forwarded-For": req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1",
      "User-Agent": req.headers.get("user-agent") || "BroomBoom NextJS Web App",
    };

    try {
      const localRes = await proxyRequest(
        `${LOCAL_BACKEND_URL}/transactions`,
        { method: "POST", headers, body: JSON.stringify(body) },
        3500
      );
      const data = await localRes.json().catch(() => ({}));
      if (localRes.ok) {
        return NextResponse.json(data, { status: localRes.status });
      }
      if (localRes.status >= 400 && localRes.status < 500) {
        return NextResponse.json(data, { status: localRes.status });
      }
    } catch {
      // Local backend unavailable; try production backend
    }

    const prodRes = await proxyRequest(
      `${PROD_BACKEND_URL}/transactions`,
      { method: "POST", headers, body: JSON.stringify(body) },
      5000
    );
    const prodData = await prodRes.json().catch(() => ({}));
    return NextResponse.json(prodData, { status: prodRes.status });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to process wallet transaction" },
      { status: 500 }
    );
  }
}
