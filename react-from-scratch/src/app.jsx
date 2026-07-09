import ReactDOM from 'react-dom/client'
import './app.css'

const label = "React and Vite"

function App() {
    return <h1 style={{'background': 'red'}}>{label}</h1>
}

const app = document.getElementById('app')
const root = ReactDOM.createRoot(app)

root.render(<App />)