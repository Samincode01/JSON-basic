const loadData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
            displayPost(data);
        });
};

let count = 0
const displayPost = (posts) => {
    const totalPosts = document.getElementById("totalPost");
    const postContainer = document.getElementById("userlists");
    postContainer.innerHTML=""
    posts.forEach((post) => {
        count++
        const li = document.createElement("li");
        li.innerText = post.title;
        postContainer.appendChild(li);
    });

    totalPosts.innerText = `Total Posts: ${count}`;
};

const hideBox = () => {
    const postContainer = document.getElementById("userlists");
    const totalPosts = document.getElementById("totalPost");

    postContainer.innerHTML = "";
    totalPosts.innerText = "Total Posts: 0";
};