export default function Articles({children}) {
  return (
    <div>
      <h1>Articles</h1>
      <div style={{
        marginTop:"50px",
        background: "blue",
        padding:"20px",
        borderRadius:"30px"
      }}>
        {children}
      </div>
    </div>
  )
}