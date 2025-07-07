
const BASE_URL = "http://localhost:9000/api/group";

function joinGroup() {
  const user_id = document.getElementById("userId").value;
  const group_id = document.getElementById("groupId").value;

  fetch(`${BASE_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Sample Group", created_by: user_id })
  })
    .then(res => res.json())
    .then(data => alert("Group joined or created successfully!"));
}

function sendMessage() {
  const group_id = document.getElementById("groupId").value;
  const sender_id = document.getElementById("userId").value;
  const content = document.getElementById("messageContent").value;
  const mediaFile = document.getElementById("mediaFile").files[0];

  const formData = new FormData();
  formData.append("roomId", group_id);
  formData.append("senderId", sender_id);
  formData.append("type", mediaFile ? "MEDIA" : "TEXT");
  if (mediaFile) formData.append("media", mediaFile);

  fetch("http://localhost:9000/media/upload", {
    method: "POST",
    body: formData,
  })
    .then(res => res.json())
    .then(data => alert("Message sent with media!"));
}

function createPost() {
  const group_id = document.getElementById("groupId").value;
  const user_id = document.getElementById("userId").value;
  const content = document.getElementById("postContent").value;
  const mediaFile = document.getElementById("postMedia").files[0];

  if (mediaFile) {
    const formData = new FormData();
    formData.append("media", mediaFile);

    fetch("http://localhost:9000/media/upload", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(uploaded => {
        const media_url = uploaded.url;
        postToGroup(group_id, user_id, content, media_url);
      });
  } else {
    postToGroup(group_id, user_id, content, null);
  }
}

function postToGroup(group_id, user_id, content, media_url) {
  fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ group_id, user_id, content, media_url })
  })
    .then(res => res.json())
    .then(data => {
      alert("Post created!");
      loadPosts();
    });
}

function loadPosts() {
  const group_id = document.getElementById("groupId").value;
  fetch(`${BASE_URL}/posts/${group_id}`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("postsContainer");
      container.innerHTML = "";
      data.data.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.innerHTML = `
          <p><b>${post.user.first_name}</b>: ${post.content}</p>
          ${post.media_url ? `<img src="${post.media_url}" width="150" />` : ""}
          <p>Likes: ${post.likes.length}</p>
          <button onclick="likePost('${post.id}', '${post.user_id}')">Like</button>
        `;
        container.appendChild(postDiv);
      });
    });
}

function likePost(post_id, user_id) {
  fetch(`${BASE_URL}/likes/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post_id, user_id })
  }).then(() => {
    alert("Liked!");
    loadPosts();
  });
}
