const express = require("express");
const app = express();

// Middleware to parse incoming JSON bodies
app.use(express.json());

// In-memory storage
let posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// 1. Read all posts (GET /posts)
app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

// 2. Upload a post (POST /posts)
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const newPost = {
    id: nextPostId++,
    title,
    content,
    comments: []
  };

  posts.push(newPost);
  console.log(`Added post: ${JSON.stringify(newPost)}`);
  res.status(201).json(newPost);
});

// 3. Edit a post (PUT /posts/:id)
app.put("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;

  res.status(200).json(post);
});

// 4. Delete a post (DELETE /posts/:id)
app.delete("/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.status(200).json({ message: "Post deleted", post: deletedPost });
});

// 5. Add a comment to a post (POST /posts/:id/comments)
app.post("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Comment text is required" });
  }

  const newComment = {
    id: nextCommentId++,
    text
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

// 6. Read post comments (GET /posts/:id/comments)
app.get("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post.comments);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});