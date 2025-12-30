import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/esm/Col";
import Row from "react-bootstrap/esm/Row";

export default function SectionSummary({ title, items }) {
  if (!items) return null;

  const normalizedItems = (() => {
    if (Array.isArray(items)) return items;

    if (typeof items === "string") return [items];

    if (typeof items === "object") {
      return Object.entries(items).map(
        ([key, value]) => `${key.toUpperCase()}: ${value}`
      );
    }

    return [];
  })();

  if (normalizedItems.length === 0) return null;

  return (
    <Card className="d-flex align-items-center bg-body-secondary my-3">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs="auto">
            <h4>{title} Section Summary</h4>
          </Col>
          <Col>
            <ul className="mb-0">
              {normalizedItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
