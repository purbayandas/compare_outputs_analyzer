import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';

export default function DeviceHeader({ data }) {
  if (!data) return null;

  return (  

    <Card className='d-flex align-items-center bg-body-secondary'>
      <Card.Body>
      <Row>
        <Col xs="auto">
          <Card expand="lg" bg="danger" className='d-flex align-items-center'>
            <Card.Body className="text-light">
              Device Name
              <h2>{data.device}</h2>
            </Card.Body>          
          </Card>
        </Col>
        
        <Col xs="auto">
          <Card expand="lg" className='d-flex align-items-center'>
            <Card.Body>
             <div>
                <div><strong>Model:</strong> {data.model}</div>
               <div><strong>Location:</strong> {data.location}</div>
               <div><strong>Captured:</strong> {data.captured_on}</div>
            </div> 
            </Card.Body>          
        </Card>
        </Col>  
        
          
        </Row>   
      </Card.Body>

  
      
    </Card>
  );
}
