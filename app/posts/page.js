import Todo from "../components/todo";
import  Link  from 'next/link';
export const metadata = {
  title: "posts page",
};
export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts",{ cache: 'no-store' });
  const posts = await response.json();

  const postjsx = posts.map((post) => {
    return (
    <Link key={post.id} href={`/posts/${post.id}`} style={{ textDecoration: 'none' }}>
      <div
        key={post.id}
        style={{
          width: "70%",
          backgroundColor: "gray",
          margin: "20px auto",
          padding: "10px",
          borderRadius: "10px",
        }}
        >
          <h1>{post.id}</h1>
          <h1>{post.title}</h1>
          <hr/>
          <p>{post.body}</p>
    </div>
  </Link>
    );
  });
  return <div>{postjsx}</div>;
}
