import Form from 'react-bootstrap/Form';

function BootstrapFileUpload({text, onChange}) {
  return (
    <>
      <Form.Group controlId="formFile" className="mb-3" bg="dark" data-bs-theme="dark">
        <Form.Label className="text-danger">{text}</Form.Label>
        <Form.Control 
          type="file"
          onChange={onChange}
       />
      </Form.Group>      
    </>
  );
}

export default BootstrapFileUpload;