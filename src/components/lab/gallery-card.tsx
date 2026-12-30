import type { ReactNode } from "react";
import { Badge, Card } from "react-bootstrap";

type GalleryCardProps = {
  number: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function GalleryCard({ number, title, description, children }: GalleryCardProps) {
  return (
    <Card className="demo-card h-100" id={`demo-${number}`}>
      <Card.Body className="d-flex flex-column">
        <div className="demo-card-heading">
          <Badge bg="primary">{number}</Badge>
          <Card.Title as="h2">{title}</Card.Title>
        </div>
        <Card.Text>{description}</Card.Text>
        <div className="demo-stage">{children}</div>
      </Card.Body>
    </Card>
  );
}
