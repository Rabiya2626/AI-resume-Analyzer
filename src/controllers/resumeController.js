const { extractTextFromPDF } = require("../utils/fileParser");
const { analyzeResumeWithAI } = require("../services/openaiService");

const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required" });
    }

    const resumeText = await extractTextFromPDF(req.file.buffer);

    const aiResponse = await analyzeResumeWithAI(resumeText);

    res.json({
      success: true,
      analysis: aiResponse,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { analyzeResume };
