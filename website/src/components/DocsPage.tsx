import React from "react";

interface NavItem {
  title: string;
  path: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { title: "Home", path: "/", adminOnly: false },
  { title: "Products", path: "/products", adminOnly: false },
  { title: "Features", path: "/features", adminOnly: false },
  { title: "MCP", path: "/mcp", adminOnly: false },
  { title: "AI Models", path: "/models", adminOnly: false },
  { title: "Documentation", path: "/docs", adminOnly: false },
  { title: "Admin", path: "/admin", adminOnly: true },
];

const NavItem: ({ title, path, adminOnly }: { title: string; path: string; adminOnly?: boolean }) => JSX.Element = ({
  title,
  path,
  adminOnly = false,
}) => {
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);

  const login = (password: string) => setIsAdmin(password === "devbyai-admin-2026");
  const logout = () => setIsAdmin(false);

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
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        background: "#0f0f23",
        padding: "1rem 1.5rem",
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
              href={item.path}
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
            >
              <span style={{ verticalAlign: "middle" }}>{item.icon || "📐"}</span>
              {title}
            </a>
          </li>
        ))
      </ul>
      {isAdmin && (
        <span style={{ marginLeft: "auto", color: "#ffd700", fontWeight: "bold", fontSize: "0.75rem" }}>
          ✅ Admin
        </span>
      )}
      {isAdmin && (
        <button onClick={() => logout()} style={{ background: "transparent", border: "none", color: "#ffd700", cursor: "pointer", fontSize: "0.75rem", padding: "0" }}>
          Logout
        </button>
      )}
    </nav>
  );
};

function DocsPage(): JSX.Element {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto", background: "#f5f7fa", minHeight: "100vh", color: "#333" }}>
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "3rem", fontWeight: "bold", margin: "0", background: "linear-gradient(135deg, #e94560, #ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "1rem" }}>
          DEVBYAI
        </h1>
        <p style={{ fontSize: "1.2rem", opacity: "0.8", margin: "0.5rem 0 0" }}>
          AI-Powered Development Agent
        </p>
      </header>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h2 style={{ color: "#ff6b6b", margin: "0 0 1.5rem 0" }}>
          📖 Documentation
        </h2>
        <p>Developer documentation for DevByAi - installation, configuration, and usage guides.</p>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          📋 Documentation Structure
        </h3>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}Introduction</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Get started with DevByAi</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}Installation</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Platform-specific installation guides</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}Configuration</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- AI provider setup, MCP configuration</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}CLI Commands</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Complete command reference</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}AI Providers</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Provider setup and model configuration</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}Agent Skills</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Agent capabilities and configuration</span>
          </li>
          <li style={{ padding: "0.75rem", marginBottom: "0.75rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "8px", marginBottom: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <span style={{ color: "#0f0f23", fontWeight: "bold" }}MCP Tools</span>
            <span style={{ color: "#666", fontSize: "0.875rem" }}>- Developer infrastructure tools</span>
          </li>
        </ul>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          🔍 Search & Navigation
        </h3>
        <p>Documentation is organized for easy navigation:</p>
        <ul style={{ listStyle: "none", padding: "0", marginBottom: "1.5rem" }}>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Sidebar navigation</strong> - Category-based navigation
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Search functionality</strong> - Find topics and commands quickly
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Copy-code buttons</strong> - Copy commands and examples instantly
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <strong>Version information</strong> - Track documentation version and updates
          </li>
        </ul>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          📦 Quick Start Guide
        </h3>
        <ol style={{ listStyle: "decimal", paddingLeft: "1.5rem" }}>
          <li>
            <strong>Install</strong>: <code>pnpm install</code> or <code>devbyai</code>
          </li>
          <li>
            <strong>Configure</strong>: Set AI provider API key in <code>devbyai.json</code>
          </li>
          <li>
            <strong>Test</strong>: Run <code>devbyai doctor</code> to verify environment
          </li>
          <li>
            <strong>Start</strong>: Run <code>devbyai</code> or <code>devbyai choose</code>
          </li>
        </ol>
      </section>

      <section style={{ background: "rgba(255, 255, 255, 0.05)", padding: "2rem", borderRadius: "12px" }}>
        <h3 style={{ color: "#0f0f23", margin: "0 0 1.5rem 0" }}>
          📚 Additional Resources
        </h3>
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <a href="https://github.com/saikirantechy/devbyai" target="_blank" style={{ color: "#ffd700", textDecoration: "none" }}>
              GitHub Repository
            </a>
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <a href="https://github.com/saikirantechy/devbyai/blob/main/README.md" target="_blank" style={{ color: "#ffd700", textDecoration: "none" }}>
              README Documentation
            </a>
          </li>
          <li style={{ padding: "0.5rem", marginBottom: "0.5rem", background: "rgba(255, 255, 255, 0.05)", borderRadius: "6px", marginBottom: "0.5rem", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff" }}>
            <a href="https://github.com/saikirantechy/devbyai/issues" target="_blank" style={{ color: "#ffd700", textDecoration: "none" }}>
              Issue Tracker
            </a>
          </li>
        </ul>
      </section>

      <div style={{ marginTop: "2rem", padding: "1rem", background: "#0f0f23", borderRadius: "8px", color: "#fff" }}>
        <h4 style={{ margin: "0 0 1rem 0" }}>🔒 Security Notice</h4>
        <p style={{ margin: "0.5rem 0 0" }}>
          This documentation does not contain API keys or sensitive credentials. All configuration should be done through environment variables or the admin platform.
        </p>
        <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem", opacity: "0.8" }}>
          For production use, configure API keys through the DevByAi admin platform rather than hardcoding in source.
        </p>
      </div>
    </div>
  );
}

export default DocsPage;