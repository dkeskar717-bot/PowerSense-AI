import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

function fileToGenerativePart(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64Data = reader.result.split(",")[1];

      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };

    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}

export async function generateFarmRecommendation(
  formData,
  farmImage
) {
  const prompt = `
You are an Expert Agriculture Solar Energy Consultant.

Analyze the farmer details and uploaded farm image.

Farmer Details

Farmer Name: ${formData.farmerName}
Mobile: ${formData.mobile}
State: ${formData.state}
District: ${formData.district}
Village: ${formData.village}
Crop: ${formData.crop}
Farm Area: ${formData.farmArea} Acres
Pump HP: ${formData.pumpHP}
Water Source: ${formData.waterSource}

Analyze the uploaded farm image and provide:

1. Recommended Solar Capacity
2. Number of Solar Panels
3. Pump Recommendation
4. Estimated Installation Cost
5. Government Subsidy
6. Final Cost
7. Annual Savings
8. ROI
9. Why this recommendation
10. Additional Suggestions

IMPORTANT RULES

- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT use code blocks.
- suggestions must be a STRING.
- Do NOT return suggestions as an array.

Return exactly this JSON format:

{
  "recommendedSolar":"",
  "panels":"",
  "pump":"",
  "estimatedCost":"",
  "governmentSubsidy":"",
  "finalCost":"",
  "annualSaving":"",
  "roi":"",
  "reason":"",
  "suggestions":""
}
`;

  let parts = [prompt];

  if (farmImage) {
    const imagePart = await fileToGenerativePart(farmImage);
    parts.push(imagePart);
  }

  const result = await model.generateContent(parts);

  const text = result.response.text();

  console.log(text);

  const clean = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    const data = JSON.parse(clean);

    if (Array.isArray(data.suggestions)) {
      data.suggestions = data.suggestions.join("\n\n");
    }

    return data;
  } catch (error) {
    console.error(clean);

    return {
      recommendedSolar: "-",
      panels: "-",
      pump: "-",
      estimatedCost: "-",
      governmentSubsidy: "-",
      finalCost: "-",
      annualSaving: "-",
      roi: "-",
      reason: clean,
      suggestions: "Unable to parse AI response.",
    };
  }
}