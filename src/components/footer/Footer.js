import { Col, Container, Row } from 'react-bootstrap'
import './Footer.css'
import Codeacademypic from '../../assets/images/Codeacademy.png'

function Footer(){
    return(
        <footer className='my-5 mb-0' >
            <Container>
                <Row >
                    <Col>
                        <h2 className='vidalokaFont'>Made with ❤️in NYC © 2025 CodeAcademy</h2>
                        <p style={{fontSize : '18px'}}>Join the millions learning the tech skills needed to grow in their careers and build the lives they want.</p>
                    </Col>
                    <Col style={{textAlign : 'right'}} >
                        <img className='img-logo' src={Codeacademypic} alt="codeAcademy-logo" />
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}

export default Footer