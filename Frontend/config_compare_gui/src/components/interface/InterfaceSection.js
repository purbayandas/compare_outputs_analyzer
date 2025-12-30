import SectionSummary from "../SectionSummary";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Accordion from "react-bootstrap/Accordion";
import { useState } from "react";
import "../../App.css";

export default function InterfaceSection({ data, summary }) {
  const [showChanged, setShowChanged] = useState(false);

  return (
    <div className="section px-3"> 

      <Accordion defaultActiveKey="0" className="accordion-centered accordion-rounded accordion-danger my-3">
        <Accordion.Item eventKey="0">
        <Accordion.Header>
          <h3>Interface Status</h3>
        </Accordion.Header>
      <Accordion.Body>
        <SectionSummary title="Interface Changes" items={summary} />

      <Form className="my-2">
        <Form.Check
          type="switch"
          id="show-changed-switch"
          label="Show changed only"
          className="switch-danger form-check-input:focus ms-4"
          checked={showChanged}
          onChange={(e) => setShowChanged(e.target.checked)}
        />
      </Form>
      <div>
        <Table bordered hover responsive="sm">
        <thead>
          <tr className="table-dark">
            <th>Interface</th>
            <th>Pre Status</th>
            <th>Post Status</th>
            <th>Pre VLAN</th>
            <th>Post VLAN</th>
            <th>Pre Duplex</th>
            <th>Post Duplex</th>
            <th>Pre Speed</th>
            <th>Post Speed</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(data)
            .filter(([_, v]) => {
              if (!showChanged) return true;

              return (
                v.pre.Status !== v.post.Status ||
                v.pre.Vlan !== v.post.Vlan ||
                v.pre.Duplex !== v.post.Duplex ||
                v.pre.Speed !== v.post.Speed
              );
            })
            .map(([iface, v]) => {
              if(v.post === null){
                v.post = {
                  "Status": "DISAPPEARED",
                  "Vlan": "N/A",
                  "Duplex": "N/A",
                  "Speed": "N/A"
                }
              }
              const statusChanged = v.pre.Status !== v.post.Status;
              const vlanChanged = v.pre.Vlan !== v.post.Vlan;
              const duplexChanged = v.pre.Duplex !== v.post.Duplex;
              const speedChanged = v.pre.Speed !== v.post.Speed;

              const rowChanged =
                statusChanged || vlanChanged || duplexChanged || speedChanged;

              return (
                <tr
                  key={iface}
                  className={rowChanged ? "table-warning" : ""}
                >
                  <td>{iface}</td>
                  <td>{v.pre.Status}</td>
                  <td className={statusChanged ? "table-danger" : ""}>
                    {v.post.Status}
                  </td>
                  <td>{v.pre.Vlan}</td>
                  <td className={vlanChanged ? "table-danger" : ""}>
                    {v.post.Vlan}
                  </td>
                  <td>{v.pre.Duplex}</td>
                  <td className={duplexChanged ? "table-danger" : ""}>
                    {v.post.Duplex}
                  </td>
                  <td>{v.pre.Speed}</td>
                  <td className={speedChanged ? "table-danger" : ""}>
                    {v.post.Speed}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </Table>

      </div>  
      </Accordion.Body>
    </Accordion.Item>
</Accordion>   
</div>

      
      
   
  );
}
