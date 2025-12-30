import SectionSummary from "../SectionSummary";
import Accordion from "react-bootstrap/Accordion";
import Table from "react-bootstrap/Table";
import "../../App.css";

export default function SwitchInfoSection({ data, summary }) {
  return (
    <div className="section px-3">
      <Accordion
        defaultActiveKey="0"
        className="accordion-centered accordion-rounded accordion-danger my-3"
      >
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <h3>Switch Stack Information</h3>
          </Accordion.Header>

          <Accordion.Body>
            <SectionSummary
              title="Switch Stack Changes"
              items={summary}
            />

            <Table bordered hover responsive="sm">
              <thead>
                <tr className="table-dark">
                  <th>Switch</th>
                  <th>Pre Role</th>
                  <th>Post Role</th>
                  <th>MAC Address</th>
                  <th>Priority</th>
                  <th>Version</th>
                  <th>State</th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(data.pre).map(([sw, pre]) => {
                    const post = data.post[sw];

                    const roleChanged = pre.Role !== post.Role;
                    const priorityChanged = pre.Priority !== post.Priority;
                    const versionChanged = pre.Version !== post.Version;
                    const stateChanged = pre.State !== post.State;

                    const rowChanged =
                    roleChanged ||
                    priorityChanged ||
                    versionChanged ||
                    stateChanged;

                    return (
                    <tr
                        key={sw}
                        className={rowChanged ? "table-warning" : ""}
                    >
                        <td>{sw}</td>

                        <td>{pre.Role}</td>

                        <td className={roleChanged ? "table-danger" : ""}>
                        {post.Role}
                        </td>

                        <td>{pre["Mac Address"]}</td>

                        <td className={priorityChanged ? "table-danger" : ""}>
                        {post.Priority}
                        </td>

                        <td className={versionChanged ? "table-danger" : ""}>
                        {post.Version}
                        </td>

                        <td className={stateChanged ? "table-danger" : ""}>
                        {post.State}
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
