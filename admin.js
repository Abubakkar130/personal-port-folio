const API = "http://localhost:5000/api";
let token = localStorage.getItem("portfolioAdminToken") || "";
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const loginStatus = document.getElementById("loginStatus");
const postStatus = document.getElementById("postStatus");
function setView(loggedIn) { loginSection.hidden = loggedIn; dashboard.hidden = 
  !loggedIn; if (loggedIn) loadAdminPosts(); }
async function request(url, options = {}) {
  const response = await fetch(`${API}${url}`, { ...options, headers: {
    "Content-Type":"application/json", ...(token ? {Authorization:`Bearer ${token}`} : {}),
    ...(options.headers || {})
  }});
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault(); loginStatus.textContent = "Checking...";
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  try { const data = await request("/auth/login", {method:"POST", body:JSON.stringify(body)});
    token = data.token; localStorage.setItem("portfolioAdminToken", token); 
    loginStatus.textContent = ""; setView(true);
  } catch (error) { loginStatus.textContent = error.message; }
});
document.getElementById("logoutBtn").addEventListener("click", () => {
  token = ""; localStorage.removeItem("portfolioAdminToken"); setView(false);
});
document.getElementById("postForm").addEventListener("submit", async event => {
  event.preventDefault(); postStatus.textContent = "Publishing...";
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  try { await request("/posts", {method:"POST", body:JSON.stringify(body)});
   event.currentTarget.reset(); postStatus.textContent = "Post published."; loadAdminPosts(); }
  catch(error) { postStatus.textContent = error.message; }
});
async function loadAdminPosts() {
  const target = document.getElementById("adminPosts"); target.textContent = "Loading...";
  try {
    const posts = await request("/posts");
    target.innerHTML = posts.map(post => `<div class="admin-post"><div><b>${safe(post.title)}</b>
    <p>${safe(post.content.slice(0,110))}</p></div><button data-id="${post._id}">Delete</button></div>`)
    .join("") || "<p>No posts yet.</p>";
    target.querySelectorAll("button[data-id]").forEach(button => button
      .addEventListener("click", async () => {
      if (!confirm("Delete this post?")) return;
      try { await request(`/posts/${button.dataset.id}`, {method:"DELETE"}); loadAdminPosts(); }
      catch(error) { postStatus.textContent = error.message; }
    }));
  } catch(error) { target.textContent = error.message; }
}
function safe(value) { return String(value).replace(/[&<>"']/g, c =>
   ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
setView(Boolean(token));
