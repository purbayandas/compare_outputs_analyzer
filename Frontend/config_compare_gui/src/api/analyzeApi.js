export async function analyzeConfigs(preFile, postFile) {
  const formData = new FormData();
  formData.append("pre_file", preFile);
  formData.append("post_file", postFile);

  const res = await fetch("http://localhost:8000/analyze", {
    method: "POST",
    body: formData
  });

  if (!res.ok) throw new Error("Backend error");

  const data = await res.json();
  return data[0];
}
