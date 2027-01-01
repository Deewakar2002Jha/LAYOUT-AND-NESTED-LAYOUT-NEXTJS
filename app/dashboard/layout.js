import Link from "next/link";
export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", gap: "30px" }}>
      {" "}
      {/* Dashboard Sidebar */}{" "}
      <aside>
        {" "}
        <h2>Dashboard Menu</h2> <Link href="/dashboard">Dashboard</Link> <br />{" "}
        <Link href="/dashboard/profile">Profile</Link> <br />{" "}
        <Link href="/dashboard/settings">Settings</Link>{" "}
      </aside>{" "}
      {/* Dashboard Page Content */} <section> {children} </section>{" "}
    </div>
  );
}
