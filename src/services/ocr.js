import Tesseract from "tesseract.js";

function match(regex, text) {
  const result = text.match(regex);

  return result ? result[1].trim() : "";
}

export async function extractBillText(file) {
  const {
    data: { text },
  } = await Tesseract.recognize(file, "eng", {
    logger: (m) => console.log(m),
  });

  const provider =
    text.match(/TATA\s*POWER/i)
      ? "Tata Power"
      : text.match(/MSEDCL/i)
      ? "MSEDCL"
      : text.match(/ADANI/i)
      ? "Adani Electricity"
      : "";

  const billAmount = match(
    /Current Bill Net.*?(\d{1,3},?\d+\.\d{2})/is,
    text
  );

  const units = match(
    /Metered Units\s*:?\s*(\d+)/i,
    text
  );

  const dueDate = match(
    /Due Date\s*:?\s*([0-9.\/-]+)/i,
    text
  );

  const meterNumber = match(
    /Meter No\.?\s*:?\s*([A-Z0-9]+)/i,
    text
  );
    const billNumber = match(
    /Bill No\.?\s*:?\s*([0-9]+)/i,
    text
  );

  const consumerNumber = match(
    /Consumer Number.*?:?\s*([0-9 ]+)/i,
    text
  );

  const consumerName =
    match(/Mr\.?\s+([A-Za-z ]+)/i, text) ||
    match(/Mrs\.?\s+([A-Za-z ]+)/i, text) ||
    match(/Name\s*:?\s*([A-Za-z ]+)/i, text);

  return {
    rawText: text,

    provider,

    billAmount: billAmount.replace(/,/g, ""),

    units,

    dueDate,

    meterNumber,

    billNumber,

    consumerNumber,

    consumerName,
  };
}