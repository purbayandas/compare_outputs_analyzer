import SectionSummary from "../SectionSummary";
import Accordion from "react-bootstrap/Accordion";
import Table from "react-bootstrap/Table";
import "../../App.css";


export default function ArpSection({ data, summary }) {
  const preMap = Object.fromEntries(
    data.pre.map(e => [e.Address, e])
  );
  const postMap = Object.fromEntries(
    data.post.map(e => [e.Address, e])
  );

  const allAddresses = Array.from(
    new Set([...Object.keys(preMap), ...Object.keys(postMap)])
  );

  return (
    <div className="section px-3">
      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
        <Accordion.Header>
          <h3>ARP table</h3>
        </Accordion.Header>
      <Accordion.Body>

      <SectionSummary
        title="ARP Table Changes"
        items={summary}
      />

      <Table bordered hover responsive="sm">
        <thead>
          <tr className="table-dark">
            <th>IP Address</th>
            <th>Pre MAC</th>
            <th>Post MAC</th>
            <th>Pre Interface</th>
            <th>Post Interface</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {allAddresses.map(addr => {
            const pre = preMap[addr];
            const post = postMap[addr];

            let status = "Unchanged";
            let rowClass = "";

            if (pre && !post) {
              status = "Removed";
              rowClass = "table-danger";
            } else if (!pre && post) {
              status = "Added";
              rowClass = "table-success";
            } else if (
              pre.MAC !== post.MAC ||
              pre.Interface !== post.Interface
            ) {
              status = "Changed";
              rowClass = "table-warning";
            }

            return (
              <tr key={addr} className={rowClass}>
                <td>{addr}</td>
                <td>{pre?.MAC || "-"}</td>
                <td>{post?.MAC || "-"}</td>
                <td>{pre?.Interface || "-"}</td>
                <td>{post?.Interface || "-"}</td>
                <td>{status}</td>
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
