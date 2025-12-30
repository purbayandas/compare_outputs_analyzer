import SectionSummary from "../SectionSummary";
import Table from "react-bootstrap/Table";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function EigrpSection({ data, summary }) {

  // ✅ Normalize to arrays
    if (!data || !data.pre || !data.post) return null;

  const preNeighbors = Array.isArray(data.pre)
    ? data.pre
    : Object.values(data.pre);

  const postNeighbors = Array.isArray(data.post)
    ? data.post
    : Object.values(data.post);

  return (
    <div className="section px-3">
      <Accordion
        defaultActiveKey="0"
        className="accordion-centered accordion-rounded accordion-danger my-3"
      >
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>EIGRP Neighbors</h3>
          </Accordion.Header>

          <Accordion.Body>
            <SectionSummary title="EIGRP Changes" items={summary} />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>Neighbor</th>
                  <th>Interface</th>
                  <th>Pre Uptime</th>
                  <th>Post Status</th>
                </tr>
              </thead>

              <tbody>
                {preNeighbors.map((pre) => {
                  const post = postNeighbors.find(
                    (p) => p.Address === pre.Address
                  );

                  const isMissing = !post;

                  return (
                    <tr
                      key={pre.Address}
                      className={isMissing ? "table-warning" : ""}
                    >
                      <td>{pre.Address}</td>
                      <td>{pre.Interface}</td>
                      <td>{pre.Uptime}</td>
                      <td className={isMissing ? "table-danger" : ""}>
                        {isMissing ? "Missing" : `Up - ${post.Uptime}`}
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
