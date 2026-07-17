import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function saveSolarReport(formData, aiResult, userEmail) {
  try {
    await addDoc(collection(db, "solarReports"), {
      userEmail,
      formData,
      aiResult,
      createdAt: serverTimestamp(),
    });

    console.log("Report Saved");
  } catch (error) {
    console.error(error);
  }
}