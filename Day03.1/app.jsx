import React from "react"
import ReactDOM from "react-dom/client"

function Header(){
    return (<>
    <h1>Welcome to my Sanjay Platform</h1>
    <h2>Here we sell courses</h2>
    </>)
}

function Main(){
    return (<>
    <p>Here we are going to talk about Sanjay what course we offer </p>
    <ul>
        <li>Web Development</li>
        <li>DevOps</li>
        <li>Dsa with C++</li>
        <li>GenAI</li>
        <li>DeepLearning</li>
        <li>MachineLearning</li>
    </ul>
    </>)
}

function Footer(){
    return(
        <>
        <h3>I am footer of Sanjay Platform</h3>

        </>
    )
}

function App(){
    return(
        <>
        <Header/>
        <Main/>
        <Footer/>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
//root.render(<><Header/> <Main/> <Footer/> </>)
root.render(<App/>)