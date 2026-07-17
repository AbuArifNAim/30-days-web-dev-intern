const postsContainer = document.getElementById('posts');
const postForm = document.getElementById('postForm');
const titleInput = document.getElementById('title');
const bodyInput = document.getElementById('body');

let allPosts = [];

// প্রথমে API থেকে 6টা post আনি
async function getPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await response.json();
  allPosts = data.slice(0, 6);
  displayPosts();
}

// Card দেখানোর ফাংশন
function displayPosts() {
  postsContainer.innerHTML = allPosts.map(post => `
    <div class="card">
      <h3>${post.title}</h3>
      <p>${post.body.substring(0, 100)}...</p>
    </div>
  `).join('');
}

// Form Submit হলে
postForm.addEventListener('submit', (e) => {
  e.preventDefault(); // পেইজ রিলোড বন্ধ করো

  // Validation
  let isValid = true;
  document.getElementById('titleError').innerText = '';
  document.getElementById('bodyError').innerText = '';

  if (titleInput.value.trim() === '') {
    document.getElementById('titleError').innerText = 'Title খালি রাখা যাবে না';
    isValid = false;
  }
  if (bodyInput.value.trim() === '') {
    document.getElementById('bodyError').innerText = 'Body খালি রাখা যাবে না';
    isValid = false;
  }

  // যদি Valid হয়
  if (isValid) {
    const newPost = {
      id: Date.now(), // Unique ID
      title: titleInput.value,
      body: bodyInput.value
    };

    allPosts.unshift(newPost); // নতুন Post সবার উপরে অ্যাড করো
    displayPosts(); // আবার দেখাও
    postForm.reset(); // Form খালি করো
    alert('Post Added Successfully! 🔥');
  }
});

getPosts();