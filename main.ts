
import { fetchData, ApiError } from "./api";
import type { User, Post } from "./types";
import "./style.css";

const usersBtn = document.querySelector<HTMLButtonElement>("#usersBtn")!;
const postsBtn = document.querySelector<HTMLButtonElement>("#postsBtn")!;
const results = document.querySelector<HTMLDivElement>("#results")!;
const status = document.querySelector<HTMLParagraphElement>("#status")!;
const sectionTitle = document.querySelector<HTMLHeadingElement>("#sectionTitle")!;

// Show loading state
function setLoading(message: string): void {
  status.textContent = message;
  results.innerHTML = "";
  usersBtn.disabled = true;
  postsBtn.disabled = true;
}

// Stop loading
function stopLoading(): void {
  usersBtn.disabled = false;
  postsBtn.disabled = false;
}

// Display error message
function showError(error: unknown): void {
  const message =
    error instanceof ApiError
      ? error.message
      : error instanceof Error
        ? error.message
        : "Something went wrong.";

  status.textContent = message;
  status.className = "status error";
}

// Load users from API
async function loadUsers(): Promise<void> {
  setLoading("Loading users...");
  sectionTitle.textContent = "User Details";

  try {
    const users = await fetchData<User[]>("/users");

    results.innerHTML = users.map(user => `
      <article class="card">
        <h3>${escapeHTML(user.name)}</h3>
        <p><strong>Username:</strong> ${escapeHTML(user.username)}</p>
        <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(user.phone)}</p>
        <p><strong>Website:</strong> ${escapeHTML(user.website)}</p>
      </article>
    `).join("");

    status.textContent = `${users.length} users loaded successfully.`;
    status.className = "status success";

  } catch (error) {
    showError(error);
  } finally {
    stopLoading();
  }
}

// Load posts from API
async function loadPosts(): Promise<void> {
  setLoading("Loading posts...");
  sectionTitle.textContent = "Post Details";

  try {
    const posts = await fetchData<Post[]>("/posts");

    results.innerHTML = posts.map(post => `
      <article class="card">
        <h3>${escapeHTML(post.title)}</h3>
        <p>${escapeHTML(post.body)}</p>
        <small>Post ID: ${post.id} | User ID: ${post.userId}</small>
      </article>
    `).join("");

    status.textContent = `${posts.length} posts loaded successfully.`;
    status.className = "status success";

  } catch (error) {
    showError(error);
  } finally {
    stopLoading();
  }
}

// Escape HTML to safely display API text
function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, character => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// Button click events
usersBtn.addEventListener("click", loadUsers);
postsBtn.addEventListener("click", loadPosts);
