export default async function ShowArticle(props) {
  const { title } = await props.params;  // ← هنا لازم نعمل await

  return (
    <div>
      <h1>show article</h1>
      <h1>{title}</h1>
    </div>
  );
}
