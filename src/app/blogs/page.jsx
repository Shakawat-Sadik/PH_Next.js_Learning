import Link from "next/link";

const BlogsPage = () => {

  const blogData = [
    {
      id: 1,
      title: "Getting Started with Modern JavaScript",
      author: "Jane Doe",
      date: "2023-10-15",
      tags: ["javascript", "es6", "web development"],
      content:
        "JavaScript has evolved significantly over the years. With the introduction of ES6, developers gained access to features like arrow functions, let/const, and template literals. This post explores these features and how they make modern JavaScript cleaner and more expressive.",
    },
    {
      id: 2,
      title: "Mastering CSS Flexbox and Grid",
      author: "John Smith",
      date: "2023-10-28",
      tags: ["css", "layout", "flexbox", "grid"],
      content:
        "Building responsive layouts used to be a nightmare with floats and clearfix hacks. Today, CSS Flexbox and Grid provide powerful, intuitive ways to arrange elements on a page. Learn when to use Flexbox for one-dimensional layouts and Grid for two-dimensional structures.",
    },
    {
      id: 3,
      title: "Understanding React Hooks",
      author: "Jane Doe",
      date: "2023-11-05",
      tags: ["react", "hooks", "frontend"],
      content:
        "Hooks revolutionized how we write React components by allowing us to use state and other React features without writing a class. In this guide, we will break down useState and useEffect, providing practical examples to help you transition from class components to functional components.",
    },
    {
      id: 4,
      title: "Building a REST API with Node.js and Express",
      author: "Alex Johnson",
      date: "2023-11-18",
      tags: ["nodejs", "express", "api", "backend"],
      content:
        "Node.js combined with Express offers a lightweight, flexible stack for building backend services. This tutorial walks you through setting up a basic REST API, handling HTTP methods like GET and POST, and implementing middleware for error handling and parsing JSON requests.",
    },
    {
      id: 5,
      title: "A Beginner's Guide to Git Version Control",
      author: "Sam Lee",
      date: "2023-12-01",
      tags: ["git", "version control", "tools"],
      content:
        "Version control is essential for any software project. Git is the most popular system available today. This beginner's guide covers the basics of initializing a repository, making commits, creating branches, and pushing your code to a remote platform like GitHub.",
    },
  ];
//   const link = ;

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-between p-24">
      <h2 className="text-3xl">Blogs</h2>
      {blogData.map((blog) => (
        <div key={blog.id} className="flex flex-col items-center justify-between flex-1 p-10" dats={blogData}>
          <h3 className="text-2xl font-bold m-4">
            {blog.title}
          </h3>
          <Link href={`/blogs/${blog.id}`}>Show Details</Link>
        </div>
      ))}
    </div>
  );
};

export default BlogsPage;
