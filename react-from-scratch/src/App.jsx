import {Header} from "./components/Header";

const label = "React and Vite"

function App() {
    return <>
        <main className="min-h-dvh bg-linear-to-b from-cyan-200 to-white to-[60vh]">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
                <Header />
            </div>
        </main>
    </>
}


export default App;