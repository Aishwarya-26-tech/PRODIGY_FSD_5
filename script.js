// LOGIN / SIGNUP TOGGLE
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const usernameField = document.getElementById("username");
const authBtn = document.getElementById("authBtn");
const authForm = document.getElementById("authForm");
const message = document.getElementById("message");

let isLogin = true;

if (loginTab && signupTab) {
  loginTab.addEventListener("click", () => {
    isLogin = true;
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    usernameField.style.display = "none";
    authBtn.textContent = "Login";
    message.textContent = "";
  });

  signupTab.addEventListener("click", () => {
    isLogin = false;
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    usernameField.style.display = "block";
    authBtn.textContent = "Signup";
    message.textContent = "";
  });

  usernameField.style.display = "none";

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usernameValue = usernameField.value.trim();
    const emailValue = document.getElementById("email").value.trim();

    if (isLogin) {
      localStorage.setItem("connectifyUser", emailValue || "Guest User");
      window.location.href = "home.html";
    } else {
      if (usernameValue === "") {
        message.textContent = "Please enter a username.";
        return;
      }
      localStorage.setItem("connectifyUser", usernameValue);
      message.style.color = "green";
      message.textContent = "Signup successful! Please login.";
      loginTab.click();
    }
  });
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

// GET CURRENT USER
const currentUser = localStorage.getItem("connectifyUser") || "Aishwarya";
const displayName = currentUser.includes("@") ? currentUser.split("@")[0] : currentUser;
const firstLetter = displayName.charAt(0).toUpperCase();

// HOME PAGE POSTS
const postsContainer = document.getElementById("postsContainer");

if (postsContainer) {
  const dummyPosts = [
    {
      username: displayName,
      caption: "Excited to build my mini social media platform 🚀",
      image: "https://picsum.photos/600/300?random=1",
      likes: 24
    },
    {
      username: "Priya",
      caption: "Beautiful evening vibes 🌇",
      image: "https://picsum.photos/600/300?random=2",
      likes: 18
    },
    {
      username: "Rahul",
      caption: "Frontend projects are actually fun once they start working 😄",
      image: "https://picsum.photos/600/300?random=3",
      likes: 31
    }
  ];

  dummyPosts.forEach(post => {
    const postCard = document.createElement("div");
    postCard.classList.add("post-card");
    postCard.innerHTML = `
      <div class="post-top">
        <div class="avatar">${post.username.charAt(0).toUpperCase()}</div>
        <div class="username">${post.username}</div>
      </div>
      <p>${post.caption}</p>
      <img src="${post.image}" alt="Post Image">
      <div class="post-actions">
        <button class="like-btn">❤️ ${post.likes} Likes</button>
        <button>💬 Comment</button>
      </div>
      <div class="comment-box">
        <input type="text" placeholder="Write a comment...">
      </div>
    `;
    postsContainer.appendChild(postCard);
  });

  // CREATE POST (dummy UI)
  const postBtn = document.getElementById("postBtn");
  const postCaption = document.getElementById("postCaption");

  if (postBtn) {
    postBtn.addEventListener("click", () => {
      const caption = postCaption.value.trim();

      if (caption === "") {
        alert("Please write something before posting.");
        return;
      }

      const newPost = document.createElement("div");
      newPost.classList.add("post-card");
      newPost.innerHTML = `
        <div class="post-top">
          <div class="avatar">${firstLetter}</div>
          <div class="username">${displayName}</div>
        </div>
        <p>${caption}</p>
        <img src="https://picsum.photos/600/300?random=${Math.floor(Math.random() * 100)}" alt="Post Image">
        <div class="post-actions">
          <button class="like-btn">❤️ 0 Likes</button>
          <button>💬 Comment</button>
        </div>
        <div class="comment-box">
          <input type="text" placeholder="Write a comment...">
        </div>
      `;

      postsContainer.prepend(newPost);
      postCaption.value = "";
    });
  }
}

// PROFILE PAGE
const profileName = document.getElementById("profileName");
const profileAvatar = document.getElementById("profileAvatar");
const profileBio = document.getElementById("profileBio");
const saveBioBtn = document.getElementById("saveBioBtn");
const bioInput = document.getElementById("bioInput");
const myPostsContainer = document.getElementById("myPostsContainer");

if (profileName) {
  profileName.textContent = displayName;
}
if (profileAvatar) {
  profileAvatar.textContent = firstLetter;
}

if (saveBioBtn) {
  saveBioBtn.addEventListener("click", () => {
    if (bioInput.value.trim() !== "") {
      profileBio.textContent = bioInput.value;
      localStorage.setItem("connectifyBio", bioInput.value);
      bioInput.value = "";
    }
  });

  const savedBio = localStorage.getItem("connectifyBio");
  if (savedBio) {
    profileBio.textContent = savedBio;
  }
}

if (myPostsContainer) {
  const myPosts = [
    {
      caption: "Started building Connectify today ✨",
      image: "https://picsum.photos/600/300?random=4"
    },
    {
      caption: "Learning frontend one project at a time 💻",
      image: "https://picsum.photos/600/300?random=5"
    }
  ];

  myPosts.forEach(post => {
    const postCard = document.createElement("div");
    postCard.classList.add("post-card");
    postCard.innerHTML = `
      <p>${post.caption}</p>
      <img src="${post.image}" alt="My Post">
    `;
    myPostsContainer.appendChild(postCard);
  });
}