import { Col, Container, Row } from 'react-bootstrap'
import ArticleItem from '../../components/article/ArticleItem'
import Navbar from '../../components/navbar/MyNavbar'
import './Home.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Footer from '../../components/footer/Footer'

function Home() {
    // and we use useState hook for save the api information from db.json
    const [articles , setArticles] = useState ([])
    // we use useEffect hook and axios package for get api information from db.json
    useEffect(() => {
        axios.get('http://localhost:5000/articles')
        .then(response => setArticles(response.data))
    } , [])
    return(
        <>
            <Navbar />
            <Container>
                <h1 className='vidalokaFont' style={{margin : '20px 0'}}>Articles List</h1>
                <Row className='row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 gy-4 py-3'>
                 {articles.map((article) => (
                      <Col key={article.id}>
                        <ArticleItem {...article} />
                    </Col>
                 ))}
                </Row>
            </Container>
            <Footer />
        </>
        
    )
}

export default Home