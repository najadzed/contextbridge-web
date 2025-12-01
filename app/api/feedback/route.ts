import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, rating, message } = await req.json();

  // 1. Fetch the form to extract tokens
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSe6Lt4Ke3giwR2BiLvGD7Y2t2xgOZrCvm7sol8D8WP6HOFJTw/viewform";

  const html = await fetch(formUrl).then((r) => r.text());

  // 🔥 Extract dynamic hidden fields
  const fbzx = html.match(/Name="fbzx" value="(.*?)"/)?.[1] || "";
  const fvv = html.match(/Name="fvv" value="(.*?)"/)?.[1] || "1";
  const draft = html.match(/Name="draftResponse" value="(.*?)"/)?.[1] || "[]";

  const formData = new FormData();
  formData.append("entry.1520630433", name);
  formData.append("entry.972368403", rating);
  formData.append("entry.411841852", message);

  // required dynamic fields
  formData.append("fbzx", fbzx);
  formData.append("fvv", fvv);
  formData.append("draftResponse", draft);
  formData.append("pageHistory", "0");

  // Submit to Google Form
  await fetch(
    "https://docs.google.com/forms/d/e/1FAIpQLSe6Lt4Ke3giwR2BiLvGD7Y2t2xgOZrCvm7sol8D8WP6HOFJTw/formResponse",
    {
      method: "POST",
      body: formData,
    }
  );

  return NextResponse.json({ ok: true });
}
