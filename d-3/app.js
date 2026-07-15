const postsContainer = document.getElementById('posts');

async function getPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    
   //first 6 posts
    const first6Posts = data.slice(0, 6);
    
    // HTML 
    postsContainer.innerHTML = first6Posts.map(post => `
      <div class="card">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      </div>
    `).join('');
    
  } catch (error) {
    postsContainer.innerHTML = "Error loading posts";
    console.error(error);
  }
}

getPosts();