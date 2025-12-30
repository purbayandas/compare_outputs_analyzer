import { useState } from "react";

import DeviceHeader from "./components/DeviceHeader";
import Loader from "./components/Loader";

import InterfaceSection from "./components/interface/InterfaceSection";
import VersionSection from "./components/version/VersionSection";
import InstallSection from "./components/install/InstallSection";
import ArpSection from "./components/arp/ArpSection";
import BgpSection from "./components/bgp/BgpSection";
import AuthSection from "./components/auth/AuthSection";


import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapNavbar from "./components/Navbar";
import CdpSection from "./components/cdp/CdpSection";
import EigrpSection from "./components/eigrp/EigrpSection";
import OspfSection from "./components/ospf/OspfSection";
import VlanSection from "./components/vlan/VlanSection";
import SwitchInfoSection from "./components/switch/SwitchInfoSection";

function App() {
  const [preFile, setPreFile] = useState(null);
  const [postFile, setPostFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = async () => {

    if (!preFile || !postFile) {
      alert("Please upload both Pre and Post files");
      return;
    }
    const formData = new FormData();
    formData.append("pre_file", preFile);
    formData.append("post_file", postFile);
    
    setLoading(true);
    setError(null);
    setResult(null);    

    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      const data_fetched = await response.json();
      const data = JSON.parse(data_fetched.summary)

      // Backend returns an array — take first device
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze configuration files.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      {/* Upload Section */}
      <BootstrapNavbar 
        setPreFile={setPreFile}
        setPostFile={setPostFile}
        onAnalyze={analyze}
      />
      
      {/* Loader */}
      {loading && <Loader />}

      {/* Error */}
      {error && <div className="error">{error}</div>}

      {/* Results */}
      {result && (
        <>
          {/* Device Context */}
          <DeviceHeader data={result[0]} />

          {/* Interface Status */}
          <InterfaceSection
            data={result[0].interface_status_changes}
            summary={result[1].section_summaries.interface_status}
          />
          {/* CDP Section */}
          <CdpSection
            data={result[0].cdp_neighbors}
            summary={result[1].section_summaries.cdp_neighbors}
          />
          {/* Version */}
          <VersionSection
            data={result[0].version_info}
            summary={result[1].section_summaries.version}
          />

          {/* Install Summary */}
          <InstallSection
            data={result[0].install_summary}
            summary={result[1].section_summaries.install}
          />

          {/* BGP */}
          <BgpSection
            data={result[0].bgp_summary}
            summary={result[1].section_summaries.bgp_summary}
          />

          {/* EIGRP */}
          <EigrpSection
            data={result[0].eigrp_neighbors}
            summary={result[1].section_summaries.eigrp_neighbors}
          /> 

          {/* OSPF */}
          <OspfSection
            data={result[0].ospf_neighbors}
            summary={result[1].section_summaries.ospf_neighbors}
          />

          {/* ARP */}
          <ArpSection
            data={result[0].arp_table}
            summary={result[1].section_summaries.arp}
          />          

          {/* Authentication */}
          <AuthSection
            data={result[0].authentication_sessions}
            summary={result[1].section_summaries.auth_sessions}
          />

          {/* VLAN brief */}
          <VlanSection
            data={result[0].vlan_brief}
            summary={result[1].section_summaries.vlan_brief}
          />

          {/* switch info */}
          <SwitchInfoSection
            data={result[0].switch_info}
            summary={result[1].section_summaries.switch_info}
          />

        </>
      )}
    </div>
  );
}

export default App;
