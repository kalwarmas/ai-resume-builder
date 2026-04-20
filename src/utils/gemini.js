export async function enhanceResumeWithGemini(resumeData, jobDescription) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('VITE_GEMINI_API_KEY is not set');
    return null;
  }

  const prompt = `You are an expert resume writer for software engineering and computer science roles.
Given the current resume data (JSON) and a job description, rewrite ONLY the fields to better match the job while keeping everything truthful, concise, and ATS-friendly.
- Keep bullet points short and action-oriented.
- Preserve the same JSON structure and keys.
- Do not add new top-level keys.
- Return ONLY the updated JSON, with no extra commentary.

Resume data:
${JSON.stringify(resumeData)}

Job description:
${jobDescription}
`;

  const body = {
    contents: [
      {
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      response_mime_type: 'application/json',
    },
  };

  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + apiKey,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Gemini API error', errorText);
    return null;
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    return null;
  }

  try {
    const parsed = JSON.parse(text);
    return parsed;
  } catch (error) {
    console.error('Failed to parse Gemini JSON', error, text);
    return null;
  }
}

