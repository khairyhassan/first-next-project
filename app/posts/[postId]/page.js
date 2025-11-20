import { Suspense } from "react";

import PostDetails from "@/app/components/postDetails";
export const metadata = {
  title: "post details ",
};
export default async function postDetailsPage(props) {
  const { postId } = await props.params;
  return (
  <div style={{padding:"20px"}}>
      <h1>post details</h1>
       <Suspense fallback={<p>Loading post...</p>}>
          <PostDetails postId={postId}/>
       </Suspense>
  </div>
  )
  
  };
  