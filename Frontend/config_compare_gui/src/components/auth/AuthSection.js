import SectionSummary from "../SectionSummary";


import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Accordion from "react-bootstrap/Accordion";

import "../../App.css";

export default function AuthSection({ data, summary }) {
  const postIfaces = new Set(data.post.map(s => s.Interface));




  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>Auth Sessions</h3>
          </Accordion.Header>
          <Accordion.Body>

      <SectionSummary
        title="Authentication Changes"
        items={summary}
      />

      <Table bordered hover responsive="sm">
        <thead>
          <tr className="table-dark">
            <th>Interface</th>
            <th>MAC Address</th>
            <th>Pre Status</th>
            <th>Post Status</th>
            

         
          </tr>
        </thead>
        <tbody>
          {data.pre.map(s => (
            <tr
              key={s.Interface}
              className={!postIfaces.has(s.Interface) ? "table-warning" : ""}
            >
              <td>{s.Interface}</td>
              <td>{s.MAC}</td>
              <td>{s.Status}</td>
              <td className={postIfaces.has(s.Interface)
                  ? ""
                  : "table-danger"}>
                {postIfaces.has(s.Interface)
                  ? "Authorized"
                  : "Removed"}
              </td>           
              
            </tr>
          ))}
        </tbody>
      </Table>
      </Accordion.Body>
    </Accordion.Item>
</Accordion>      
    </div>
  );
}
