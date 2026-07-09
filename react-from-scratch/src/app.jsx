import ReactDOM from 'react-dom/client'
import './app.css'

const label = "React and Vite"

function App() {
    return <h1 className="font-mono text-4xl">{label}</h1>
}

const app = document.getElementById('app')
const root = ReactDOM.createRoot(app)

root.render(<App />)


// npx create vite@latest - project name, select a framework, select a variant