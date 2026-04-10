import { Card } from 'react-bootstrap';

export default function PageHeader(props) {
  return (
    <>
      <Card className="bg-light">
        <Card.Body>
          <h1>{props.text}</h1>
          {props.subtext && <p className="mb-0">{props.subtext}</p>}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}