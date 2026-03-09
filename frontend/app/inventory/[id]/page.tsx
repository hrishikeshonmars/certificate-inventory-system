import BackButton from "../../components/BackButton";
async function getCertificate(id: string) {
  const res = await fetch(`https://127.0.0.1:8443/certificates/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch certificate");
  }

  return res.json();
}

export default async function CertificateDetail({ params }: any) {
  const { id } = await params;
  const cert = await getCertificate(id);

  return (
    <div
      style={{
        padding: 32,
        minHeight: "100vh",
        background: "var(--background)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: "#222",
      }}
    >
      <BackButton />
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          marginBottom: 32,
          letterSpacing: 1,
          color: "#111",
        }}
      >
        Certificate Detail
      </h1>
      <div
        style={{
          background: "#f5f7fa",
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          padding: 32,
          minWidth: 400,
          marginBottom: 32,
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <b>ID:</b>{" "}
          <span style={{ color: "#1a237e", fontWeight: 600 }}>{cert.id}</span>
        </div>
        <div style={{ marginBottom: 16 }}>
          <b>Subject:</b> {cert.subject}
        </div>
        <div style={{ marginBottom: 16 }}>
          <b>Issuer:</b> {cert.issuer}
        </div>
        <div style={{ marginBottom: 16 }}>
          <b>Expiration:</b>{" "}
          <span style={{ color: "#e65100", fontWeight: 600 }}>
            {cert.expiration}
          </span>
        </div>
      </div>
      <div
        style={{
          background: "#fff3e0",
          borderRadius: 12,
          boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          padding: 24,
          minWidth: 400,
        }}
      >
        <h3
          style={{
            fontSize: 20,
            fontWeight: 600,
            marginBottom: 12,
            color: "#b26a00",
          }}
        >
          SAN Entries
        </h3>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          {cert.san_entries.map((san: string) => (
            <li
              key={san}
              style={{ marginBottom: 6, fontSize: 16, color: "#222" }}
            >
              {san}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
