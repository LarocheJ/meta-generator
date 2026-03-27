console.log("CWD:", process.cwd());
console.log("ENV:", process.env.ANTHROPIC_API_KEY?.slice(0, 15));

import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import * as cheerio from "cheerio";

const ANTHROPIC_MODEL = "claude-sonnet-4-6";

function getErrorDetails(error: unknown) {
  const message = error instanceof Error ? error.message : "Internal server error";

  if (/invalid x-api-key/i.test(message)) {
    return {
      status: 500,
      message:
        "Anthropic API key is invalid or expired. Update ANTHROPIC_API_KEY in .env.local and restart the server.",
    };
  }

  if (/unexpected token|json/i.test(message)) {
    return {
      status: 502,
      message: "Anthropic returned a response that could not be parsed as JSON.",
    };
  }

  return { status: 500, message };
}

export async function GET() {
  console.log("GET /api/generate hit");
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  const { url, keywords } = await req.json();

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is missing. Add it to .env.local and restart the server." },
      { status: 500 }
    );
  }

  try {
    // STEP 1: Scrape the URL
    const targetUrl = new URL(url);
    const pageResponse = await fetch(targetUrl, {
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36 MetaGen/1.0",
      },
      redirect: "follow",
    });

    if (!pageResponse.ok) {
      return NextResponse.json(
        {
          error: `Failed to fetch page content (${pageResponse.status} ${pageResponse.statusText})`,
        },
        { status: 502 }
      );
    }

    const html = await pageResponse.text();
    const $ = cheerio.load(html);
    const pageTitle = $("title").text();
    const h1 = $("h1").first().text();
    const bodyText = $("body").text().slice(0, 3000);

    // STEP 2: Call Claude API
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const message = await client.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are an SEO expert. Based on the following website content, generate:\n- A meta title (max 60 characters)\n- A meta description (max 160 characters)\n${keywords?.length ? `Incorporate these keywords where natural: ${keywords.join(", ")}` : ""}\n\nPage title: ${pageTitle}\nH1: ${h1}\nBody content: ${bodyText}\n\nRespond with ONLY valid JSON in this format:\n{ "title": "...", "description": "..." }. Do not wrap the JSON in markdown code blocks.`,
        },
      ],
    });

    const textContent = message.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      return NextResponse.json(
        { error: "Failed to generate meta tags" },
        { status: 500 }
      );
    }

    const result = JSON.parse(textContent.text);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in generate route:", error);
    const { status, message } = getErrorDetails(error);
    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}
