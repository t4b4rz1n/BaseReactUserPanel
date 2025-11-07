import { ApiService } from "./api/apiService"; // <-- Use modern ApiService

type DataObject = { [key: string]: any };

const flattenObject = (
  obj: DataObject,
  parent: string = "",
  res: DataObject = {}
): DataObject => {
  for (let key in obj) {
    const propName = parent ? `${parent}_${key}` : key;
    if (
      obj[key] !== null &&
      typeof obj[key] === "object" &&
      !Array.isArray(obj[key])
    ) {
      flattenObject(obj[key], propName, res);
    } else if (Array.isArray(obj[key])) {
      res[propName] = JSON.stringify(obj[key]); // Serialize arrays to a single field
    } else {
      res[propName] = obj[key];
    }
  }
  return res;
};

const escapeCSVValue = (value: any): string => {
  const stringValue = String(value ?? "");
  if (
    stringValue.includes('"') ||
    stringValue.includes(",") ||
    stringValue.includes("\n")
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
};

const convertToCSV = (array: DataObject[]): string => {
  if (array.length === 0) return "";
  const flattenedArray = array.map((item) => flattenObject(item));
  const headers = Object.keys(flattenedArray[0]);

  const rows = flattenedArray.map((item) => {
    return headers.map((header) => escapeCSVValue(item[header])).join(",");
  });

  return [headers.join(","), ...rows].join("\n");
};

const saveCSV = (data: string, filename: string) => {
  const blob = new Blob([data], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const fetchAndDownloadCSV = async (
  url: string,
  filename: string,
  pageSize: number = 1000
) => {
  try {
    // Correctly use ApiService to ensure authentication is handled
    const res = await ApiService.getList<any[]>(url, {
      params: { page: 1, page_size: pageSize },
    });
    const allData = res.data.results;

    if (allData && allData.length > 0) {
      const csvData = convertToCSV(allData);
      saveCSV(csvData, filename);
    } else {
      alert("No data to export.");
    }
  } catch (error) {
    console.error("Error fetching data for CSV export:", error);
    alert("Failed to export data.");
  }
};
