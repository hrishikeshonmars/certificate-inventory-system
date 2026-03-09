import Link from "next/link";

async function getCertificates() {
  const res = await fetch("https://127.0.0.1:8443/certificates", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch certificates");
  }
  return res.json();
}

export default async function Dashboard() {
  const certificates = await getCertificates();
  const total = certificates.length;
  const expiringSoon = certificates.filter((cert: any) => {
    const exp = new Date(cert.expiration);
    const now = new Date();
    const diffDays = (exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    return diffDays <= 30;
  });

  return (
    <div
      style={{
        padding: 32,
        minHeight: "100vh",
        background: "var(--background)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#222",
      }}
    >
      <h1
        style={{
          fontSize: 36,
          fontWeight: 700,
          marginBottom: 32,
          letterSpacing: 1,
          color: "#111",
        }}
      >
        Certificate Dashboard
      </h1>
      <div
        style={{
          display: "flex",
          gap: 32,
        }}
      >
        <div
          style={{
            background: "#f5f7fa",
            borderRadius: 16,
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            padding: 32,
            minWidth: 220,
            textAlign: "center",
            color: "#222",
          }}
        >
          <div style={{ fontSize: 18, color: "#444", marginBottom: 8 }}>
            Total Certificates
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#1a237e" }}>
            {total}
          </div>
        </div>
        <div
          style={{
            background: "#fff3e0",
            borderRadius: 16,
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            padding: 32,
            minWidth: 220,
            textAlign: "center",
            color: "#222",
          }}
        >
          <div style={{ fontSize: 18, color: "#b26a00", marginBottom: 8 }}>
            Expiring in 30 Days
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#e65100" }}>
            {expiringSoon.length}
          </div>
        </div>
      </div>
      <Link
        href="/inventory"
        style={{
          marginTop: 40,
          fontSize: 18,
          color: "#1976d2",
          textDecoration: "underline",
          fontWeight: 500,
        }}
      >
        Go to Inventory
      </Link>
    </div>
  );
}
