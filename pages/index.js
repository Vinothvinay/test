export default function Home({ timestamp }) {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>Hello from Sentinel</h1>
      <p>Deployed at: {timestamp}</p>
    </div>
  )
}

export function getServerSideProps() {
  return {
    props: {
      timestamp: new Date().toISOString(),
    },
  }
}
