import SectionSummary from "../SectionSummary";
import Table from "react-bootstrap/Table";
import Accordion from "react-bootstrap/Accordion";
import "../../App.css";

export default function OspfSection({ data, summary }) {

  // 🛡️ Guard against bad props
  if (!data || !data.pre || !data.post) return null;

  // Normalize pre/post to arrays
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
            <h3>OSPF Neighbors</h3>
          </Accordion.Header>

          <Accordion.Body>
            <SectionSummary title="OSPF Changes" items={summary} />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>Neighbor ID</th>
                  <th>Interface</th>
                  <th>Pre State</th>
                  <th>Post State</th>
                </tr>
              </thead>

              <tbody>
                {preNeighbors.map((pre) => {
                  const post = postNeighbors.find(
                    (p) => p.ID === pre.ID
                  );

                  const isMissing = !post;

                  return (
                    <tr
                      key={pre.ID}
                      className={isMissing ? "table-warning" : ""}
                    >
                      <td>{pre.ID}</td>
                      <td>{pre.Interface}</td>
                      <td>{pre.State}</td>
                      <td className={isMissing ? "table-danger" : ""}>
                        {isMissing ? "Missing" : post.State}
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
