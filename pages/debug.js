export default function DebugPage() {
  console.log("Rendering debug page...");
  
  return (
    <div style={{padding: '20px'}}>
      <h1>Debug Page</h1>
      <p>This is a debug page for Next.js</p>
      <pre>{JSON.stringify(process.env, null, 2)}</pre>
    </div>
  );
}

// Aggiunto SSR per evitare problemi lato client
export async function getServerSideProps() {
  console.log("Running getServerSideProps for debug page");
  return {
    props: {}
  };
}
