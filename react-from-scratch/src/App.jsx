import {Header} from "./components/Header";
import {Container} from "./components/Container";
import {PageWrapper} from "./components/PageWrapper";

const label = "React and Vite"

function App() {
    return <>
        <PageWrapper>
            <Container>
                <Header />
                <main>ssd</main>
            </Container>
        </PageWrapper>
    </>
}


export default App;