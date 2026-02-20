const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const analyzeResumeWithAI = async (resumeText) => {
  const prompt = `
You are an expert HR recruiter.

Analyze the resume below and return structured JSON with:
- strengths
- weaknesses
- missing_skills
- improvement_suggestions
- ats_feedback

Resume:
${resumeText}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
  });

  return response.choices[0].message.content;
};

module.exports = { analyzeResumeWithAI };
