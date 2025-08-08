// src/PDFParser.js
import { useEffect } from "react";

function removeUndefined(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  );
}

const PDFParser = ({ setData }) => {
  useEffect(() => {
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.12.313/pdf.worker.min.js";
    }
  }, []);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const fileReader = new FileReader();
    fileReader.onload = async (e) => {
      const typedArray = new Uint8Array(e.target.result);

      try {
        const pdf = await window.pdfjsLib.getDocument(typedArray).promise;
        let fullText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map((item) => item.str).join(" ");
          fullText += pageText + " ";
        }

        let regex =
          /(?<academic_year>\d{4} - \d{4})|(?<full_name>(M\.?|Mme\.?) \w+ \w+)|((?<unit_title>UE\s*\d\.\d - UE\s*\d\.\d)\s(?<unit_name>\w*))|((?<course_category>R\d\.\d{2}|SAE \d\.\d{2})\s(?<course_name>[\w .é&',]+?)\s*(?<coefficient>\d?\d\.\d)\s*(?<score>\d?\d\.\d{2}))/gm;
        
        const matches = [...fullText.matchAll(regex)];
        const parsedData = matches
          .map(e => removeUndefined(e.groups))
          .filter((row) => Object.keys(row).length > 0);

        // Update state with parsed data
        setData(parsedData);
        console.log("Full Text:", fullText);
        console.log("Parsed Data:", parsedData);
      } catch (error) {
        console.error("Error parsing PDF:", error);
      }
    };

    fileReader.readAsArrayBuffer(file);
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold">PDF Parser</h1>
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="bg-gray-200 p-2 rounded mt-4"
      />
    </div>
  );
};

export default PDFParser;
