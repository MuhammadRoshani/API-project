import "./About";
import MyNavbar from "../../components/navbar/MyNavbar";
import Footer from "../../components/footer/Footer";
import { Container } from "react-bootstrap";

function About() {
  return (
    <>
      <MyNavbar />
      <Container>
        <h1 style={{fontFamily : 'serif'}}><mark>About CodeAcademy:</mark></h1>
        <h3 className="my-4">Our History:</h3>

        <p style={{ textAlign: "justify" }} className="py-4">
          When we started Codecademy, our goal was to give anyone in the world the ability to learn the skills they’d need to succeed in the 21st century. We set out to create a new, interactive way of learning — making it engaging, flexible, and accessible for as many people as possible. Since then, we have helped millions of people worldwide unlock modern technical skills and reach their full potential through code. ✨
        </p>

        <h3>Our Mission:</h3>

        <p style={{ textAlign: "justify" }} className="py-4">
          We want to create a world where anyone can build something meaningful with technology, and everyone has the learning tools, resources, and opportunities to do so. Code contains a world of possibilities — all that’s required is the curiosity and drive to learn. At Codecademy, we are committed to empowering all people, regardless of where they are in their coding journeys, to continue to learn, grow, and make an impact on the world around them.This website is using a security service to protect itself from online attacks. The action you just performed triggered the security solution. There are several actions that could trigger this block including submitting a certain word or phrase, a SQL command or malformed data.You can email the site owner to let them know you were blocked. Please include what you were doing when this page came up and the Cloudflare Ray ID found at the bottom of this page.
        </p>
      </Container>

      <Footer />
    </>
  );
}
export default About;