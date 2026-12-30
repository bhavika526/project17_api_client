Typed API Client with Fetch and TypeScript

##Project Description

This project demonstrates how to create a typed API client using TypeScript and the Fetch API.
It retrieves user and post information from the JSONPlaceholder API and displays the information in a responsive dashboard.

## Technologies Used

- HTML
- CSS
- TypeScript
- Fetch API
- JSONPlaceholder API
- Vite

## Implementation Steps

### 1. Initialize tsconfig
Created a TypeScript configuration file with strict type checking.

### 2. Define Response Interfaces
Created User and Post interfaces to define the structure of API responses.

### 3. Write Fetch Wrapper with Generics
Created a reusable generic fetchData<T>() function to retrieve API data and handle errors.

### 4. Use in Sample UI
Connected the API client to a responsive dashboard with buttons to load users and posts.

## Features

- Typed API responses
- Reusable generic fetch function
- API error handling
- Loading status
- User information display
- Post information display
- Responsive interface
- Safe rendering of API text

## API Used

https://jsonplaceholder.typicode.com

## Installation

1. Install Node.js.
2. Open the project folder in Command Prompt.
3. Run:

npm install

## Run Project

npm run dev

Open the local URL displayed in the terminal.

## Build Project

npm run build

## Learning Outcomes

- Understanding TypeScript interfaces
- Using generic functions
- Working with Fetch API
- Handling asynchronous requests
- Managing API errors
- Connecting TypeScript with an HTML interface
