import { Link, Outlet, useParams } from "react-router-dom";

const posts = [
  { id: "first-post", title: "My first post", body: "This is the content of the first post." },
  { id: "learning-react", title: "Learning React", body: "React makes building interfaces easier." },
];

export function BlogLayout() {
  return (
    <div>
      <h4>Blog</h4>
      <Outlet />
    </div>
  );
}

export function BlogList() {
  return (
    <ul className="plain-list">
      {posts.map((p) => (
        <li key={p.id}>
          <Link to={`/routing/blog/${p.id}`}>{p.title}</Link>
        </li>
      ))}
    </ul>
  );
}

export function BlogPost() {
  const { postId } = useParams();
  const post = posts.find((p) => p.id === postId);

  if (!post) return <p className="error">Post not found.</p>;

  return (
    <div>
      <h5>{post.title}</h5>
      <p>{post.body}</p>
      <Link to="/routing/blog">Back to blog</Link>
    </div>
  );
}