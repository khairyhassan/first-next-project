

export default async function postDetails({postId}) {

  await new Promise((resolve) => { setTimeout(() => { resolve() }, 2000) });

  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`,
    { cache: 'no-store' }
  );
  const post= await response.json();
  console.log(`========${postId}`);
  
  return (
  <div>
      
    <div
    style={{
      width: "70%",
      backgroundColor: "gray",
      margin: "20px auto",
      padding: "10px",
      borderRadius: "10px",
    }}>
      <h1>{post.id}</h1>
      <h1>{post.title}</h1>
      <hr/>
      <p>{post.body}</p>
    </div>
  </div>
  )
  
  };
  