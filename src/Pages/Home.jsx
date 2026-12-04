import { Button, Card, Col, Form, ListGroup, Row } from 'react-bootstrap'
import { toast } from 'react-toastify'
import zonnepanelen from '../assets/zonnepanelen.jpg'
import robot from '../assets/robot.jpg'
import mars from '../assets/mars.jpg'

const artikelen = [
  {
    id: 1,
    afbeelding: zonnepanelen,
    titel: 'Breakthrough in Renewable Energy: Solar Panels Now 50% More Efficient!',
    tekst:
      'Scientists at the forefront of renewable energy research have announced a groundbreaking advancement in solar panel technology. The new panels boast a remarkable 50% increase...',
  },
  {
    id: 2,
    afbeelding: robot,
    titel: 'Researchers Develop Self-Learning Robots Capable of Human-like Adaptation',
    tekst:
      'In a significant leap forward for artificial intelligence, researchers have unveiled...',
  },
  {
    id: 3,
    afbeelding: mars,
    titel: 'Astronauts Successfully Establish Permanent Colony on Mars',
    tekst:
      "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
]

const laatsteNieuws = [
  { id: 1, soort: 'Global Health Crisis:', titel: 'New Pandemic Strain Emerges' },
  { id: 2, soort: 'Tech:', titel: 'Industry Giants Face Antitrust Probe Over Market Dominance' },
  { id: 3, soort: 'LIVE:', titel: 'Electric Flying Cars Set to Take to the Skies', live: true },
  {
    id: 4,
    soort: 'Climate:',
    titel: 'Environmental Activists Rally Against Amazon Rainforest Deforestation',
    leestijd: '3 min.',
  },
]

const trending = [
  { id: 1, soort: 'Medical:', titel: 'Gene Therapy Offers Hope for Incurable Diseases' },
  {
    id: 2,
    soort: 'Tech:',
    titel: 'Emerging Cybersecurity Threats Highlighted in International Conference',
  },
  {
    id: 3,
    soort: 'Science:',
    titel: 'Submersible Mission Uncovers Hidden Ecosystems in Mariana Trench',
  },
]

function ArtikelKaart({ artikel }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={artikel.afbeelding} alt="" />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{artikel.titel}</Card.Title>
        <Card.Text>{artikel.tekst}</Card.Text>
        <Button variant="primary" className="w-100 mt-auto">
          Read more
        </Button>
      </Card.Body>
    </Card>
  )
}

function NieuwsLijst({ berichten }) {
  return (
    <ListGroup variant="flush" className="mb-4">
      {berichten.map((bericht) => (
        <ListGroup.Item key={bericht.id}>
          <strong className={bericht.live ? 'text-danger' : ''}>{bericht.soort}</strong>{' '}
          {bericht.titel}
          {bericht.leestijd && (
            <small className="text-body-secondary"> ({bericht.leestijd})</small>
          )}
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

function Nieuwsbrief() {
  function aanmelden(event) {
    event.preventDefault()
    toast.success('Thanks for signing up!')
    event.target.reset()
  }

  return (
    <Card className="mb-4">
      <Card.Body>
        <Form onSubmit={aanmelden}>
          <p className="fw-bold mb-0">Stay up-to-date with the latest news.</p>
          <Form.Group className="mb-3" controlId="nieuwsbriefEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" required />
          </Form.Group>
          <Button variant="dark" type="submit" className="w-100">
            Sign me up
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

function Home() {
  const [hoofdartikel, ...overigeArtikelen] = artikelen

  return (
    <Row>
      <Col lg={9}>
        <Row>
          <Col xs={12} className="mb-4">
            <ArtikelKaart artikel={hoofdartikel} />
          </Col>
          {overigeArtikelen.map((artikel) => (
            <Col md={6} className="mb-4" key={artikel.id}>
              <ArtikelKaart artikel={artikel} />
            </Col>
          ))}
        </Row>
      </Col>
      <Col lg={3}>
        <h3>Catch up on the latest global news</h3>
        <NieuwsLijst berichten={laatsteNieuws} />
        <Nieuwsbrief />
        <h3>Trending articles</h3>
        <NieuwsLijst berichten={trending} />
      </Col>
    </Row>
  )
}

export default Home
