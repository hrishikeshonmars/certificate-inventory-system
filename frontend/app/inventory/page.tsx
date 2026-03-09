import Link from "next/link";
import BackButton from "../components/BackButton";

async function getCertificates() {
  const res = await fetch("https://localhost:8443/certificates", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch certificates");
  }

  return res.json();
}

export default async function InventoryPage() {
  const certificates = await getCertificates();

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
        Certificates Inventory
      </h1>
      <div
        style={{
          background: "#f5f7fa",
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          padding: 24,
          minWidth: 700,
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e3eafc" }}>
              <th
                style={{
                  padding: "12px 8px",
                  fontWeight: 600,
                  fontSize: 16,
                  textAlign: "left",
                  borderBottom: "2px solid #c5cae9",
                  color: "#222",
                }}
              >
                ID
              </th>
              <th
                style={{
                  padding: "12px 8px",
                  fontWeight: 600,
                  fontSize: 16,
                  textAlign: "left",
                  borderBottom: "2px solid #c5cae9",
                  color: "#222",
                }}
              >
                Subject
              </th>
              <th
                style={{
                  padding: "12px 8px",
                  fontWeight: 600,
                  fontSize: 16,
                  textAlign: "left",
                  borderBottom: "2px solid #c5cae9",
                  color: "#222",
                }}
              >
                Issuer
              </th>
              <th
                style={{
                  padding: "12px 8px",
                  fontWeight: 600,
                  fontSize: 16,
                  textAlign: "left",
                  borderBottom: "2px solid #c5cae9",
                  color: "#222",
                }}
              >
                Expiration
              </th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((cert: any, idx: number) => (
              <tr
                key={cert.id}
                style={{
                  background: idx % 2 === 0 ? "#fff" : "#f0f4ff",
                  transition: "background 0.2s",
                  color: "#222",
                }}
              >
                <td style={{ padding: "10px 8px", fontWeight: 500 }}>
                  <Link
                    href={`/inventory/${cert.id}`}
                    style={{ color: "#1a237e", textDecoration: "underline" }}
                  >
                    {cert.id}
                  </Link>
                </td>
                <td style={{ padding: "10px 8px" }}>{cert.subject}</td>
                <td style={{ padding: "10px 8px" }}>{cert.issuer}</td>
                <td style={{ padding: "10px 8px" }}>{cert.expiration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
