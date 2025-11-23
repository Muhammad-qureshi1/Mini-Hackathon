// Get logged-in user
if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
}

let currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "login.html";
}

document.getElementById("username").innerText = currentUser.name;

// Dark / Light Mode
const themeToggle = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme") || "light";
document.body.classList.add(currentTheme);

if (currentTheme === "dark") {
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}
themeToggle.addEventListener("click", () => {
    if (document.body.classList.contains("light")) {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});


// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
});

// Load posts
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Create Post
document.getElementById("postBtn").addEventListener("click", () => {
    const text = document.getElementById("postText").value;
    const img = document.getElementById("postImage").value;

    if (text.trim() === "") {
        alert("Post cannot be empty!");
        return;
    }

    const newPost = {
        // id: Date.now(),
        user: currentUser.name,
        text,
        img,
        likes: 0,
        // createdAt: new Date()
    };

    posts.unshift(newPost);

    localStorage.setItem("posts", JSON.stringify(posts));

    document.getElementById("postText").value = "";
    document.getElementById("postImage").value = "";
    // document.getElementById("postImage").style.width=100;

    displayPosts(posts);
});

// Display Posts
function displayPosts(list) {
    const container = document.getElementById("feedContainer");
    container.innerHTML = "";

    list.forEach(post => {
        const card = document.createElement("div");
        card.className = "post";

        card.innerHTML = `
            <p class="post-text">${post.text}</p>
            ${post.img ? `<img src="${post.img}" class="post-img">` : ""}
            <small>${new Date(post.createdAt).toLocaleString()}</small>

            <div class="post-actions">
                <button class="likeBtn">❤️ ${post.likes}</button>
                <button class="deleteBtn">🗑</button>
            </div>
        `

        // Like button
        card.querySelector(".likeBtn").addEventListener("click", () => {
            post.likes++;
            localStorage.setItem("posts", JSON.stringify(posts));
            displayPosts(posts);
        });

        // Delete button
        card.querySelector(".deleteBtn").addEventListener("click", () => {
            if (confirm("Delete post?")) {
                posts = posts.filter(p => p.id !== post.id);
                localStorage.setItem("posts", JSON.stringify(posts));
                displayPosts(posts);
            }
        });

        container.appendChild(card);
    });
}

displayPosts(posts);

// Search posts
document.getElementById("searchInput").addEventListener("input", e => {
    const value = e.target.value.trim();
    if (!value) return displayPosts(posts); // agar empty ho to sab dikhao

    const pattern = new RegExp('\\b' + value + '\\b', 'i'); // word boundary match
    const filtered = posts.filter(post => pattern.test(post.text));
    displayPosts(filtered);
});

// Iss sai string consider nhi kar rha tha numbers ko top posts parla rha tha.
// document.getElementById("searchInput").addEventListener("input", e => {
//     let value = e.target.value.toLowerCase();

//     const filtered = posts.filter(post => post.text.toLowerCase().includes(value));
//     displayPosts(filtered);
// });

// Sorting
document.getElementById("sortSelect").addEventListener("change", e => {
    let val = e.target.value;

    if (val === "latest") posts.sort((a, b) => b.id - a.id);
    if (val === "oldest") posts.sort((a, b) => a.id - b.id);
    if (val === "liked") posts.sort((a, b) => b.likes - a.likes);

    displayPosts(posts);
});
