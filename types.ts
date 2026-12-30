
// User response interface
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

// Post response interface
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// API error interface
export interface ApiErrorResponse {
  message: string;
}
