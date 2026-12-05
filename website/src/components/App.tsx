import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useSearchParams } from "react-router-dom";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "devbyai-admin-2026";

interface NavItem {
  title: string;
  path: string;
  adminOnly?: boolean;
  icon?: string;
}

const navItems: NavItem[] = [
  { title: "Home", path: "/", adminOnly: false, icon: "🏠" },
  { title: "Products", path: "/products", adminOnly: false, icon: "📦" },
  { title: "Features", path: "/features", adminOnly: false, icon: "⚙️" },
  { title: "MCP", path: "/mcp", adminOnly: false, icon: "🛠️" },
  { title: "AI Models", path: "/models", adminOnly: false, icon: "🤖" },
  { title: "Documentation", path: "/docs", adminOnly: false, icon: "📘" },
  { title: "Admin", path: "/admin", adminOnly: true, icon: "🔐" },
];

const NavItem: ({ title, path, adminOnly, icon }: { title: string; path: string; adminOnly?: boolean; icon?: string }) => JSX.Element = ({
  title,
  path,
  adminOnly = false,
  icon = "📐",
}) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const navigate = useNavigate();

  const login = (password: string) => setIsAdmin(password === ADMIN_PASSWORD);
  const logout = () => {
    setIsAdmin(false);
    navigate("/");
  };

  if (adminOnly && !isAdmin) {
    return (
      <div style={{ textAlign: "center", margin: "2rem 0" }}>
        <h3>Admin Area</h3>
        <p>Enter admin password to access management features:</p>
        <input
          type="password"
          ref={ref => (ref as HTMLInputElement).focus()}
          onKeyDown={(e) => {
            if (e.key === "Enter") login((ref as HTMLInputElement).value);
          }}
        />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "1rem 1.5rem",
          background: "#0f0f23",
          color: "#fff",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            <span style={{ background: "linear-gradient(135deg, #e94560, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              DEVBYAI
            </span>
          </span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5em" }}>
            v0.1.0
          </span>
        </div>
        <ul style={{ display: "flex", gap: "1rem", marginLeft: "auto", padding: "0" }}>
          {navItems.map((item) => (
            <li key={item.path} style={{ listStyle: "none" }}>
              <a
                href={path}
                style={{
                  textDecoration: "none",
                  color: "rgba(255, 255, 255, 0.8)",
                  fontWeight: isAdmin && item.adminOnly ? "bold" : "500",
                  fontSize: "0.875rem",
                  transition: "color 0.3s",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "6px",
                  background: isAdmin && item.adminOnly ? "rgba(255, 255, 255, 0.1)" : "transparent",
                }}
                onClick={() => navigate(path)}
              >
                <span style={{ verticalAlign: "middle" }}>{icon || "📐"}</span>
                {title}
              </a>
            </li>
          ))}
        </ul>
        {isAdmin && (
          <span style={{ marginLeft: "auto", color: "#ffd700", fontWeight: "bold", fontSize: "0.75rem" }}>
            ✅ Admin
          </span>
        )}
        {isAdmin && (
          <button
            onClick={() => logout()}
            style={{
              background: "transparent",
              border: "none",
              color: "#ffd700",
              cursor: "pointer",
              fontSize: "0.75rem",
              padding: "0",
            }}
          >
            Logout
          </button>
        )}
      </nav>

      <hr style={{ margin: "2rem 0", borderColor: "rgba(255, 255, 255, 0.1)" }} />

      <Routes>
        <Route path="/" element={<PublicPages />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/mcp" element={<MCPPage />} />
        <Route path="/models" element={<ModelsPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;