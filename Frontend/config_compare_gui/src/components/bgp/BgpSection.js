import SectionSummary from "../SectionSummary";

import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Accordion from "react-bootstrap/Accordion";

import "../../App.css";


export default function BgpSection({ data, summary }) {
  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>BGP Summary</h3>
          </Accordion.Header>
          <Accordion.Body>

            <SectionSummary title="BGP Changes" items={summary} />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>Neighbor</th>
                  <th>Pre Up/Down Time</th>
                  <th>Post Up/Down Time</th>
                  <th>Pre Prefixes</th>
                  <th>Post Prefixes</th>
                </tr>
              </thead>
              <tbody>
                {data.pre.neighbors.map(preNbr => {
                  const postNbr = data.post.neighbors.find(
                    n => n.neighbor_ip === preNbr.neighbor_ip
                  );

                  const changed = preNbr.State !== postNbr.State;

                  return (
                    <tr key={preNbr.neighbor_ip} className={changed ? "table-warning" : ""}>
                      <td>{preNbr.neighbor_ip}</td>
                      <td>{preNbr.UpDown}</td>
                      <td>{postNbr.UpDown}</td>
                      <td>{preNbr.State}</td>
                      <td className={changed ? "table-danger" : ""}>
                        {postNbr.State || "Missing"}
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
