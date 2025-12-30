import Button from 'react-bootstrap/Button';

function BootstrapButton({onClick}) {
  return (
    <>
      <Button variant="danger" type="button" onClick={onClick}>Analyze</Button>      
    </>
  );
}

export default BootstrapButton;