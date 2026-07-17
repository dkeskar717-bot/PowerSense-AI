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

export async function generateSolarRecommendation(
  formData,
  houseImage,
  ocrText
) {
  const prompt = `
You are an Expert Solar Energy Consultant.

Analyze the customer information, OCR electricity bill data and uploaded house image.

Customer Details

Owner Name: ${formData.ownerName}
State: ${formData.state}
Monthly Electricity Bill: ${formData.monthlyBill}
Roof Type: ${formData.roofType}
Roof Area: ${formData.roofArea}
Family Members: ${formData.familyMembers}

OCR BILL DATA

${ocrText}

If OCR contains Monthly Bill, Units, Provider or other electricity bill details,
use those values instead of assuming.

Analyze the uploaded house image and provide:

1. Roof suitability
2. Recommended Solar Capacity
3. Number of Solar Panels
4. Estimated Installation Cost
5. Government Subsidy
6. Final Cost
7. Monthly Savings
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
  "estimatedCost":"",
  "governmentSubsidy":"",
  "finalCost":"",
  "monthlySaving":"",
  "roi":"",
  "reason":"",
  "suggestions":""
}
`;

  let parts = [prompt];

  if (houseImage) {
    const imagePart = await fileToGenerativePart(houseImage);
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
      estimatedCost: "-",
      governmentSubsidy: "-",
      finalCost: "-",
      monthlySaving: "-",
      roi: "-",
      reason: clean,
      suggestions: "Unable to parse AI response."
    };
  }
}