const postsContainer = document.getElementById('posts');
const loadMoreBtn = document.getElementById('loadMore');

let allPosts = []; // সব ডাটা এখানে রাখবো
let showCount = 3; // প্রথমে 3টা দেখাবো

async function getPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    allPosts = await response.json();
    displayPosts(); // প্রথম 3টা দেখাও
  } catch (error) {
    postsContainer.innerHTML = "Error loading posts";
  }
}

// Card দেখানোর ফাংশন
function displayPosts() {
  const postsToShow = allPosts.slice(0, showCount);
  
  postsContainer.innerHTML = postsToShow.map(post => `
    <div class="card">
      <h3>${post.title}</h3>
      <p>${post.body.substring(0, 100)}...</p>
    </div>
  `).join('');

  // যদি সব Card দেখানো শেষ হয়ে যায়, বাটন লুকাও
  if (showCount >= allPosts.length) {
    loadMoreBtn.style.display = 'none';
  }
}

// বাটনে ক্লিক করলে
loadMoreBtn.addEventListener('click', () => {
  showCount += 3; // আরো 3টা বাড়াও
  displayPosts();
});

getPosts();