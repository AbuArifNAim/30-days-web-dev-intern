async function getposts() {
    try{const res= await fetch('https://jsonplaceholder.typicode.com/posts');
    const data=await res.json();
    
    data.slice(0,3).map(post=>console.log(post.title));}

    catch(error){
        console.log("Network Error",error);
    }
}
getposts();