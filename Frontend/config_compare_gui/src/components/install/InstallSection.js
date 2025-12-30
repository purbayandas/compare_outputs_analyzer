import SectionSummary from "../SectionSummary";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function InstallSection({ data, summary }) {
  const fields = ["package_name", "version", "status", "role"];


  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
        <Accordion.Header>
          <h3>Install Summary</h3>
        </Accordion.Header>
      <Accordion.Body>
      <SectionSummary
        title="Install Summary Changes"
        items={summary}
      />

      <Table bordered hover responsive="sm">
        <thead>
          <tr className="table-dark">
            <th>Field</th>
            <th>Pre</th>
            <th>Post</th>
          </tr>
        </thead>
        <tbody>
          {fields.map(field => {
            const changed = data.pre[field] !== data.post[field];

            return (
              <tr key={field}>
                <td>{field.replaceAll("_", " ")}</td>
                <td>{data.pre[field]}</td>
                <td className={changed ? "table-danger" : ""}>
                  {data.post[field]}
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
