import SectionSummary from "../SectionSummary";
import Table from "react-bootstrap/Table";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function VlanSection({ data, summary }) {
  const postVlans = new Set(data.post.map(v => v.VLAN));

  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>VLAN Brief</h3>
          </Accordion.Header>
          <Accordion.Body>

            <SectionSummary title="VLAN Changes" items={summary} />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>VLAN</th>
                  <th>Name</th>
                  <th>Pre Status</th>
                  <th>Post Status</th>
                </tr>
              </thead>
              <tbody>
                {data.pre.map(v => (
                  <tr key={v.VLAN} className={!postVlans.has(v.VLAN) ? "table-warning" : ""}>
                    <td>{v.VLAN}</td>
                    <td>{v.Name}</td>
                    <td>{v.Status}</td>
                    <td className={!postVlans.has(v.VLAN) ? "table-danger" : ""}>
                      {postVlans.has(v.VLAN) ? "Present" : "Missing"}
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
