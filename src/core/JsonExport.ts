import { ApiService } from "./api/apiService"; // <-- Use modern ApiService

type DataObject = { [key: string]: unknown };

const saveJSON = (data: DataObject[], filename: string) => {  
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const fetchAndDownloadJSON = async (
  url: string,
  filename: string,
  pageSize: number = 1000
) => {
  try {
    // Correctly use ApiService to ensure authentication is handled
    const res = await ApiService.getList<DataObject[]>(url, {
      params: { page: 1, page_size: pageSize },
    });
    const allData = res.data.results;

    if (allData && allData.length > 0) {
      saveJSON(allData, filename);
    } else {
      alert("No data to export.");
    }
  } catch (error) {
    console.error("Error fetching data for JSON export:", error);
    alert("Failed to export data.");
  }
};
