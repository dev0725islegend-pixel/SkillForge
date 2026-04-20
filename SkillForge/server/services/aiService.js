class AIService {
  buildGuidance({ skill, task, progressIndex }) {
    if (!skill || !task) {
      return null;
    }

    return {
      provider: "placeholder",
      hint: `Focus on one observable outcome for "${task.title}" before you expand scope. Small wins keep your momentum high.`,
      nextStep: `Set a 15-minute timer, complete task ${progressIndex + 1} in ${skill.name}, and capture one takeaway before moving on.`,
    };
  }
}

const aiService = new AIService();

export default aiService;
