
import BootstrapFileUpload from './BootstrapFileUpload';
import BootstrapButton from './BootstrapButton';
import Navbar from 'react-bootstrap/Navbar';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function BootstrapNavbar({ setPreFile, setPostFile, onAnalyze }) {
  return (
    <Navbar expand="lg" className="d-flex justify-content-around bg-body-tertiary" bg="dark" data-bs-theme="dark">      
        <Row>
          <Col xs="auto">
        <BootstrapFileUpload 
            text="Choose Pre Upgrade File"
            onChange={(e) => setPreFile(e.target.files[0])}
        />        
      </Col>
      </Row>
      <Row>
        <Col xs="auto">
          <BootstrapFileUpload 
            text="Choose Post Upgrade File"
            onChange={(e) => setPostFile(e.target.files[0])}
          />
        </Col>        
      </Row> 

      <Row>
        <Col xs="auto">
           <BootstrapButton onClick={onAnalyze}/> 
        </Col>        
      </Row>      
    
    </Navbar>
  );
}

export default BootstrapNavbar;