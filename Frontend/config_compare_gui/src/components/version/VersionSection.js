import SectionSummary from "../SectionSummary";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function VersionSection({ data, summary }) {
  return (
    <div className="section px-3">    
    <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
        <Accordion.Header>
          <h3>Software Version</h3>
        </Accordion.Header>
      <Accordion.Body>

      <SectionSummary title="Version Changes" items={summary} />

      <Table bordered hover responsive="sm">
        <thead>
          <tr className="table-dark">
            <th>Parameters</th>
            <th>Pre Status</th>
            <th>Post Status</th>            
          </tr>

        </thead>
        <tbody>
          {Object.keys(data.pre).map(key => {
            const changed = data.pre[key] !== data.post[key];
            return (
              <tr key={key}>
                <td>{key}</td>
                <td>{data.pre[key]}</td>
                <td className={changed ? "table-danger" : ""}>
                  {data.post[key]}
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
         
      </Accordion.Body>   

      </Accordion.Item>
</Accordion> 
    </div>
    
  );
}
