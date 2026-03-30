export async function POST(req) {
  const { cv, jd } = await req.json();

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4.1",
      input: `You are a senior HR expert. Tailor this CV for the job.\n\nCV:\n${cv}\n\nJob Description:\n${jd}`
    })
  });

  const data = await response.json();
  return Response.json({ result: data.output_text || "No response" });
}
