const groq = require("../config/aiConfig");

const generateProfile = async (req, res) => {
  try {
    const { name, role, skills, experience, tone, type } = req.body;

    const systemPrompt = `You are an expert personal branding coach. Write a ${tone} ${type} for ${name}. 
    Focus on these skills: ${skills}. Experience: ${experience}. 
    Output ONLY the final content without any extra text.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate a high-impact profile for a ${role}.` }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.6,
    });

    const aiResponse = chatCompletion.choices[0]?.message?.content || "";
    
    res.status(200).json({
      success: true,
      result: aiResponse,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({ success: false, error: "AI Engine Error" });
  }
};

module.exports = { generateProfile };