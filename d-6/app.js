const postsContainer = document.getElementById('posts');
const searchInput = document.getElementById('searchInput');

let allPosts = [];

// API থেকে Data আনা
async function getPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await response.json();
  allPosts = data.slice(0, 20); // 20 টা নেই এবার
  displayPosts(allPosts); // সব দেখাও
}

// Card দেখানোর ফাংশন - এখন parameter নিবে
function displayPosts(postsToShow) {
  if (postsToShow.length === 0) {
    postsContainer.innerHTML = `<p class="no-result">No posts found 😢</p>`;
    return;
  }

  postsContainer.innerHTML = postsToShow.map(post => `
    <div class="card">
      <h3>${post.title}</h3>
      <p>${post.body.substring(0, 100)}...</p>
    </div>
  `).join('');
}

// Search করার ফাংশন
searchInput.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase(); // ছোট হাতের করে নাও

  const filteredPosts = allPosts.filter(post => {
    return post.title.toLowerCase().includes(searchTerm); // title এ আছে কিনা
  });

  displayPosts(filteredPosts); // Filter করা data দেখাও
});

getPosts();