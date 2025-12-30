import SectionSummary from "../SectionSummary";
import Table from "react-bootstrap/Table";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function CdpSection({ data, summary }) {
  const postKeys = new Set(
    data.post.map(
      n => `${n["Device ID"]}-${n["Local Intrfce"]}`
    )
  );

  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>CDP Neighbors</h3>
          </Accordion.Header>
          <Accordion.Body>

            <SectionSummary title="CDP Changes" items={summary} />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>Device ID</th>
                  <th>Local Interface</th>
                  <th>Platform</th>
                  <th>Pre Status</th>
                  <th>Post Status</th>
                </tr>
              </thead>
              <tbody>
                {data.pre.map(n => {
                  const key = `${n["Device ID"]}-${n["Local Intrfce"]}`;
                  const existsPost = postKeys.has(key);

                  return (
                    <tr key={key} className={!existsPost ? "table-warning" : ""}>
                      <td>{n["Device ID"]}</td>
                      <td>{n["Local Intrfce"]}</td>
                      <td>{n.Platform}</td>
                      <td>Present</td>
                      <td className={!existsPost ? "table-danger" : ""}>
                        {existsPost ? "Present" : "Missing"}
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
