const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Store blogs in memory
let blogs = [];

// ✅ CREATE BLOG API
app.post("/api/blogs", (req, res) => {
  const {
    blog_id,
    blog_description,
    blog_image,
    blog_content,
    blog_created_date,
    blog_updated_date
  } = req.body;

  if (!blog_id || !blog_description) {
    return res.status(400).json({
      message: "blog_id and blog_description are required"
    });
  }

  const newBlog = {
    blog_id,
    blog_description,
    blog_image,
    blog_content,
    blog_created_date,
    blog_updated_date
  };

  blogs.push(newBlog);

  res.status(201).json({
    message: "Blog created successfully",
    data: newBlog
  });
});

// ✅ GET ALL BLOGS API
app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});