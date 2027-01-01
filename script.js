const API_BASE = "http://localhost:5000/api";
const blogContainer = document.getElementById("blogPosts");
const contactForm = document.getElementById("contactForm");
const statusBox = document.getElementById("contactStatus");

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

async function loadPosts() {
  if (!blogContainer) return;
  try {
    const response = await fetch(`${API_BASE}/posts`);
    if (!response.ok) throw new Error("Could not load posts");
    const posts = await response.json();
    if (!posts.length) {
      blogContainer.innerHTML = '<p class="empty">No posts yet. New updates will appear here.</p>';
      return;
    }
    blogContainer.innerHTML = posts.map(post => `
      <article class="post-card">
        <span class="post-date">${new Date(post.createdAt).toLocaleDateString()}</span>
        <h3>${escapeHTML(post.title)}</h3>
        <p>${escapeHTML(post.content)}</p>
      </article>`).join("");
  } catch (error) {
    blogContainer.innerHTML ='<p class="empty">Posts are unavailable.Please make sure the backend is running.</p>';
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    statusBox.textContent = "Sending...";
    const formData = Object.fromEntries(new FormData(contactForm).entries());
    try {
      const response = await fetch(`${API_BASE}/messages`, {
        method: "POST", headers: {"Content-Type":"application/json"},
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Message could not be sent");
      statusBox.textContent = "Thank you! Your message has been received.";
      contactForm.reset();
    } catch (error) {
      statusBox.textContent = error.message + ". Check that the backend and MongoDB are running.";
    }
  });
}
loadPosts();
