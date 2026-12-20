
const API_BASE_URL = "http://127.0.0.1:8000";

// Get backend welcome message
export async function getBackendMessage() {
  try {
    const response = await fetch(`${API_BASE_URL}/`);

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    return await response.json();
  } catch (error) {
    console.error("API Connection Error:", error);
    throw error;
  }
}

// Submit customer enquiry
export async function submitEnquiry(enquiry) {
  try {
    const response = await fetch(`${API_BASE_URL}/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(enquiry)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to submit enquiry");
    }

    return data;
  } catch (error) {
    console.error("Enquiry Submission Error:", error);
    throw error;
  }
}
