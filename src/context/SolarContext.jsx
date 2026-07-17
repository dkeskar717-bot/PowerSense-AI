import { createContext, useState } from "react";

export const SolarContext = createContext();

export default function SolarProvider({ children }) {
  const [formData, setFormData] = useState({});
  const [aiResult, setAiResult] = useState(null);

  const [houseImage, setHouseImage] = useState(null);
  const [billImage, setBillImage] = useState(null);

  return (
    <SolarContext.Provider
      value={{
        formData,
        setFormData,
        aiResult,
        setAiResult,
        houseImage,
        setHouseImage,
        billImage,
        setBillImage,
      }}
    >
      {children}
    </SolarContext.Provider>
  );
}