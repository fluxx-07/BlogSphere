import { improveBlogContent } from "../services/geminiService.js";

export async function improveContent(req, res) {
  console.log("AI improvement request received");

  try {
    const { content } = req.body;

    if (!content || typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        message: "Blog content is required",
      });
    }

    const improvedBlog = await improveBlogContent(content);

    if (!improvedBlog || !improvedBlog.trim()) {
      throw new Error("Gemini returned an empty response");
    }

    return res.status(200).json({
      message: "Content improved successfully",
      improvedContent: improvedBlog,
    });
    } catch (error) {
    console.error("AI improvement error:", error);

    return res.status(500).json({
      message: "Failed to improve blog content",
    });
    }
}
