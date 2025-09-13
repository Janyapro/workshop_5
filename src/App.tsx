import './App.css'
import Counter from './components/counter'
import Form from './components/form'

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "20px",
        padding: "40px",
        background: "#f9fafb",
        minHeight: "100vh",
      }}
    >
      <Counter />
      <Form />
    </div>
  )
}



export default App
