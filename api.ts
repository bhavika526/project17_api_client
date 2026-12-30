
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Custom API error
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// Generic fetch wrapper
export async function fetchData<T>(
  endpoint: string
): Promise<T> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    // Check whether the request was successful
    if (!response.ok) {
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status
      );
    }

    // Convert response into JSON
    const data: T = await response.json();

    return data;

  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new Error(
      "Unable to connect to the API. Please check your internet connection."
    );
  }
}
