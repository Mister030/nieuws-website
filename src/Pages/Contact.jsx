import { Button, Card, Col, Form, Row } from 'react-bootstrap'
import { toast } from 'react-toastify'
import logo from '../assets/logo.svg'

const welkomstTekst =
  "Welcome to Global News Wire's contact page! We value your feedback and inquiries. Whether you're a member of the media seeking press information, an advertiser interested in partnership opportunities, or an individual with questions about our subscription services, we're here to assist you. Please feel free to reach out to us via phone, email, or the contact form below. Our dedicated teams are ready to address your needs promptly and professionally. Thank you for choosing Global News Wire as your trusted source for reliable news and information."

function ContactFormulier() {
  function versturen(event) {
    event.preventDefault()
    toast.success('Thank you for your message! We will get back to you soon.')
    event.target.reset()
  }

  return (
    <Card className="mb-4">
      <Card.Body>
        <Form onSubmit={versturen}>
          <Row>
            <Form.Group as={Col} md={6} className="mb-3" controlId="naam">
              <Form.Label>Your name</Form.Label>
              <Form.Control type="text" required />
            </Form.Group>
            <Form.Group as={Col} md={6} className="mb-3" controlId="email">
              <Form.Label>Your email</Form.Label>
              <Form.Control type="email" required />
            </Form.Group>
          </Row>
          <Form.Group className="mb-3" controlId="bericht">
            <Form.Label>Your message</Form.Label>
            <Form.Control as="textarea" rows={2} required />
          </Form.Group>
          <div className="text-end">
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}

function ContactGegevens() {
  return (
    <Card className="mb-4">
      <Card.Body>
        <img src={logo} alt="Global News Wire" width="72" height="72" className="float-end" />
        <p>
          <strong>Headquarters:</strong>
          <br /> Global News Wire
          <br /> 123 Main Street
          <br /> New York, NY 10001
          <br /> United States
        </p>
        <p>
          Phone: +1(555) 555-5555
          <br /> Email: <a href="mailto:info@globalnewswire.com">info@globalnewswire.com</a>
        </p>
        <p>
          <strong>For Media Inquiries:</strong>
          <br /> Press Contact: Sarah Johnson
          <br /> Email: <a href="mailto:press@globalnewswire.com">press@globalnewswire.com</a>
          <br /> Phone: +1 (555) 555-1234
        </p>
        <p className="mb-0">
          <strong>For Advertising Opportunities:</strong>
          <br /> Advertising Department
          <br /> Email: <a href="mailto:advertise@globalnewswire.com">advertise@globalnewswire.com</a>
          <br /> Phone: +1 (555) 555-5678
        </p>
      </Card.Body>
    </Card>
  )
}

function Contact() {
  return (
    <>
      <h1>
        Get in <span className="text-primary">touch</span>
      </h1>
      <p>{welkomstTekst}</p>
      <Row>
        <Col lg={8}>
          <ContactFormulier />
        </Col>
        <Col lg={4}>
          <ContactGegevens />
        </Col>
      </Row>
    </>
  )
}

export default Contact
