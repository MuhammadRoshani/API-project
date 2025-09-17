import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './pages/home/Home'
import About from './pages/about/About'
import AddArticle from './pages/addArticle/AddArticle'
import Article from './pages/article/Article'
import EditArticle from './pages/editArticle/EditArticle'
import NotFound from "./NotFound"


function App(){
    return(
        // routes
        <BrowserRouter>
            <Routes>
                <Route path="/" element = {<Home />} />
                <Route path="/about" element = {<About />} />
                <Route path="/add-article" element = {<AddArticle />} />
                {/* we use articleId for get our id for buttons for edit and delete */}
                <Route path="/article/:articleId" element = {<Article />} />
                <Route path="/edit-article/:articleId" element = {<EditArticle />} />
                <Route path="*" element = {<NotFound />} />

            </Routes>
        </BrowserRouter>
    )
}

export default App