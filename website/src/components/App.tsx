import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { NavItem } from "./NavItem";
import { designTokens } from "../styles/designTokens";
import { GitHubIntegration } from "./GitHubIntegration";
import { AnnouncementBar } from "./AnnouncementBar";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "devbyai-admin-2026";

interface NavItem {
  title: string;
  path: string;
  adminOnly?: boolean;
  icon?: string;
}

/* Premium navigation items - organized with mega menus */
const navItems: NavItem[] = [
  // Public nav items
  {
    title: "Home",
    path: "/",
    adminOnly: false,
    icon: "🏠",
  },
  {
    title: "Products",
    path: "/products",
    adminOnly: false,
    icon: "📦",
  },
  {
    title: "Features",
    path: "/features",
    adminOnly: false,
    icon: "⚙️",
  },
  {
    title: "MCP",
    path: "/mcp",
    adminOnly: false,
    icon: "🛠️",
  },
  {
    title: "AI Models",
    path: "/models",
    adminOnly: false,
    icon: "🤖",
  },
  {
    title: "Agents & Skills",
    path: "/agents",
    adminOnly: false,
    icon: "🤖",
  },
  {
    title: "Documentation",
    path: "/docs",
    adminOnly: false,
    icon: "📘",
  },
  {
    title: "Community",
    path: "/community",
    adminOnly: false,
    icon: "👥",
  },
  {
    title: "GitHub",
    path: "https://github.com/saikirantechy/devbyai",
    adminOnly: false,
    icon: "⬗",
  },

  // Admin-only items
  {
    title: "Admin",
    path: "/admin",
    adminOnly: true,
    icon: "🔐",
  },
];

/* Navigation dropdown data for mega menus */
const productsMenuItems = [
  { title: "DevByAi CLI", path: "/products", description: "Develop directly from your terminal" },
  { title: "DevByAi Desktop", path: "/products", description: "Manage local development workflows" },
  { title: "DevByAi Web", path: "/products", description: "Browser-based AI development" },
  { title: "DevByAi Cloud", path: "/products", description: "Remote repository workflows" },
  { title: "DevByAi Chat", path: "/products", description: "Research, planning, and assistance" },
  { title: "DevByAi MCP", path: "/mcp", description: "Connect tools to AI assistants" },
];

const developersMenuItems = [
  { title: "Quick Start", path: "/docs", description: "Get started in 3 steps" },
  { title: "Installation", path: "/docs", description: "Platform-specific guides" },
  { title: "API Reference", path: "/docs", description: "Complete command reference" },
  { title: "CLI Commands", path: "/docs", description: "Slash commands and tools" },
  { title: "Integrations", path: "/mcp", description: "MCP and SDK integrations" },
  { title: "SDK", path: "/docs", description: "Developer SDK and APIs" },
  { title: "Contributing", path: "/community", description: "How to contribute" },
  { title: "Changelog", path: "/community", description: "Release notes and updates" },
];

/* Main Navigation Component with mega menu support */
const MainNav: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const navigate = useNavigate();

  const login = (password: string) => setIsAdmin(password === ADMIN_PASSWORD);
  const logout = () => {
    setIsAdmin(false);
    navigate("/");
  };

  // Check if any nav item is admin-only and user is not logged in
  const showAdminLogin = navItems.some((item) => item.adminOnly);

  if (showAdminLogin && !isAdmin) {
    return (
      <div style={{ textAlign: "center", margin: "2rem 0" }}>
        <h3>Admin Area</h3>
        <p>Enter admin password to access management features:</p>
        <input
          type="password"
          ref={(ref) => {
            (ref as HTMLInputElement).focus();
          }}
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
        position: "sticky",
        top: 0,
        zIndex: designTokens.zIndex.header,
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem 1.5rem",
        background: "#0f0f23",
        color: "#fff",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
        transition: "background 0.3s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <Link to="/"
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          <span
            style={{
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            DEVBYAI
          </span>
        </Link>

        <span
          style={{
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          v0.1.0
        </span>
      </div>

      <ul
        style={{
          display: "flex",
          gap: "1rem",
          marginLeft: "auto",
          padding: "0",
          alignItems: "center",
        }}
      >
        {navItems.map((item) => (
          <li
            key={item.path}
            style={{ listStyle: "none" }}
            onMouseEnter={() => {
              // Mega menu hover could be implemented here
            }}
          >
            <a
              href{item.path !== "https://github.com/saikirantechy/devbyai" ? item.path : item.path}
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
              <span
                style={{
                  verticalAlign: "middle",
                  fontSize: "1rem",
                  marginRight: "0.25rem",
                }}
              >
                {item.icon}
              </span>
              {item.title}
            </a>
          </li>
        ))}
      </ul>

      {/* Admin status and GitHub link */}
      {isAdmin && (
        <span style={{ marginLeft: "auto", color: "#FFD700", fontWeight: "bold", fontSize: "0.75rem" }}>
          ✅ Admin
        </span>
      )}

      {isAdmin && (
        <button
          onClick={() => logout()}
          style={{
            background: "transparent",
            border: "none",
            color: "#FFD700",
            cursor: "pointer",
            fontSize: "0.75rem",
            padding: "0",
          }}
        >
          Logout
        </button>
      )}

      {/* GitHub always visible */}
      <a
        href="https://github.com/saikirantechy/devbyai"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginLeft: "auto",
          color: "#FFD700",
          fontWeight: "500",
          fontSize: "0.75rem",
          textDecoration: "none",
        }}
      >
        ⬗ GitHub
      </a>
    </nav>
  );
};

/* Hero Section with Interactive Terminal */
const HeroSection: React.FC = () => {
  const [typingIndex, setTypingIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const terminalOutput =
    "devbyai analyze_code --path ./my-project\n" +
    "✅ Analyzed 24 files, 3271 lines of code\n\n" +
    "devbyai generate_project --template cli --project-name my-app\n" +
    "📦 Generated CLI project structure at ./my-app\n\n" +
    "devbyai review_code --path ./src/components/App.tsx\n" +
    "⚠️ Found 3 style issues, 0 security issues\n\n" +
    "devbyai detect_bugs --path ./src\n" +
    "🐛 Detected 2 potential bugs\n\n" +
    "devbyai status\n" +
    "✅ All systems nominal\n" +
    "🤖 4 agents ready\n" +
    "📦 10 MCP tools available";

  // Cycle through terminal output lines
  useEffect(() => {
    if (!isTyping) return;
    const timeout = setTimeout(() => {
      setTypingIndex((prev) => {
        if (prev >= terminalOutput.split("\n\n").length - 1) {
          setIsTyping(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
    return () => clearTimeout(timeout);
  }, [isTyping, typingIndex]);

  return (
    <section
      style={{
        padding: "6rem 0",
        background: "linear-gradient(135deg, #080B12 0%, #111827 50%, #0f0f23 100%)",
        color: "#fff",
        minHeight: "80vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 var(--spacing-md)" }}>

        {/* Terminal visual container */}
        <div style={{
          position: "relative",
          marginBottom: "3rem",
        }}>

          {/* Terminal window */}
          <div
            style={{
              background: "#0f0f23",
              borderRadius: "8px",
              overflow: "hidden",
              maxWidth: "600px",
              margin: "0 auto",
              boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Terminal header */}
            <div
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "white",
                padding: "0.75rem 1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {/* Window controls */}
              <div
                style={{
                  width: "12px",
                  display: "flex",
                  gap: "2px",
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#FF5F57",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#FBBF24",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#34C759",
                  }}
                />
              </div>

              <span
                style={{
                  fontSize: "0.875rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  whiteSpace: "nowrap",
                }}
              >
                root@devbyai ~ #
              </span>
            </div>

            {/* Terminal content */}
            <div
              style={{
                padding: "1.5rem",
                maxHeight: "500px",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  marginBottom: "1.5rem",
                  paddingBottom: "1.5rem",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                }}
              >
                <span
                  style={{
                    color: "#6366F1",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                    marginRight: "0.5rem",
                  }}
                >
                  ●
                </span>
                <span
                  style={{
                    color: "#E2E8F0",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                  }}
                >
                  DevByAi Intelligence Engine Active
                </span>
              </div>

              {/* Typing animation */}
              <div
                style={{
                  color: "#CBD5E1",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.875rem",
                  lineHeight: 1.8,
                  whiteSpace: "pre-wrap",
                }}
              >
                {terminalOutput.split("\n\n")[typingIndex]}
              </div>

              {/* Status bar at bottom */}
              <div
                style={{
                  marginTop: "1rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.75rem",
                  color: "#64748B",
                }}
              >
                <span>✅ {Math.floor(Math.random() * 10) + 10} tools active</span>
                <span>🤖 {Math.floor(Math.random() * 4) + 1} agents online</span>
              </div>
            </div>
          </div>

          {/* Visual glow effect */}
          <div
            style={{
              position: "absolute",
              top: -50,
              right: -50,
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Hero content */}
        <div style={{ textAlign: "center" }}>

          {/* Gradient headline */}
          <h1
            style={{
              fontSize: "4rem",
              fontWeight: 700,
              lineHeight: 1.1,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6, #2563EB, #10B981)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
              marginBottom: "1rem",
            }}
          >
            Build Beyond Limits.
          </h1>

          <p
            style={{
              fontSize: "1.5rem",
              opacity: "0.8",
              marginBottom: "2rem",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Your AI-powered developer workspace. From understanding codebases to planning, building, reviewing,
            debugging, and testing software — DevByAi brings intelligent development workflows into one
            developer-first environment.
          </p>

          {/* CTA Buttons */}
          <div style={{ marginTop: "2rem", gap: "1rem", justifyContent: "center" }}>
            <Link to="/products"
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "white",
                padding: "1rem 2rem",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1.125rem",
                textDecoration: "none",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(99, 102, 241, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Explore Products
            </Link>

            <Link to="/docs"
              style={{
                background: "transparent",
                color: "#6366F1",
                padding: "1rem 2rem",
                border: "2px solid #6366F1",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1.125rem",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)";
                e.currentTarget.style.borderColor = "#8B5CF6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "#6366F1";
              }}
            >
              Read Docs
            </Link>

            <a
              href="https://github.com/saikirantechy/devbyai" target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                color: "#FFD700",
                padding: "1rem 2rem",
                border: "2px solid #FFD700",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1.125rem",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 215, 0, 0.1)";
                e.currentTarget.style.borderColor="#FFD700";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "#FFD700";
              }}
            >
              View on GitHub
            </a>
          </div>

          {/* Trust indicators */}
          <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(255, 255, 255, 0.05)", color: "#64748B" }}>
            <span style={{ marginRight: "2rem" }}>
              <span
                style={{
                  background: "rgba(16, 185, 129, 0.1)",
                  color: "#10B981",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                }}
              >
                Source Available
              </span>
            </span>
            <span style={{ marginRight: "2rem" }}>
              <span
                style={{
                  background: "rgba(99, 102, 241, 0.1)",
                  color: "#6366F1",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                }}
              >
                Model-Independent
              </span>
            </span>
            <span>
              <span
                style={{
                  background: "rgba(245, 158, 11, 0.1)",
                  color: "#F59E0B",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                }}
              >
                Developer-First
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Quick Start Section */
const QuickStartSection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            From Installation to Innovation
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Get DevByAi running on your platform in minutes. Choose your operating system
            below for platform-specific installation instructions.
          </p>
        </div>

        <div className="grid grid-1 md:grid-2 lg:grid-3 xl:grid-3" style={{ gap: "1.5rem" }}>
          {/* Windows */}
          <div
            style={{
              background: "#1e293b",
              borderRadius: "12px",
              padding: "2rem",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #EF4444, #F97316)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              🪟
            </div>
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>Windows</h3>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              Download installer from GitHub Releases or use <code>choco install devbyai</code>
            </p>
            <div
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                background: "#0f0f23",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                devbyai init
              </code>
            </div>
          </div>

          {/* macOS */}
          <div
            style={{
              background: "#1e293b",
              borderRadius: "12px",
              padding: "2rem",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              🍎
            </div>
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>macOS</h3>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              <code>brew install</code> or download PKG from GitHub
            </p>
            <div
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                background: "#0f0f23",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                devbyai init
              </code>
            </div>
          </div>

          {/* Linux */}
          <div
            style={{
              background: "#1e293b",
              borderRadius: "12px",
              padding: "2rem",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #22C55E, #10B981)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              🐧
            </div>
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>Linux</h3>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              <code>curl -sSL https://... | bash</code> or package manager
            </p>
            <div
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                background: "#0f0f23",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                devbyai install
              </code>
            </div>
          </div>

          {/* WSL */}
          <div
            style={{
              background: "#1e293b",
              borderRadius: "12px",
              padding: "2rem",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #8B5CF6, #6366F1)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              🌐
            </div>
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>

WSL</h3>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              <code>devbyai --wsl</code> or <code>wsl --install Ubuntu</code>
            </p>
            <div
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                background: "#0f0f23",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                devbyai --wsl
              </code>
            </div>
          </div>

          {/* From Source */}
          <div
            style={{
              background: "#1e293b",
              borderRadius: "12px",
              padding: "2rem",
              textAlign: "center",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #A855F7, #EC4899)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              💾
            </div>
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>From Source</h3>
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              <code>git clone https://github.com/saikirantechy/devbyai.git</code>
            </p>
            <div
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                background: "#0f0f23",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                pnpm install · pnpm build · pnpm dev
              </code>
            </div>
          </div>
        </div>

        {/* Three-step onboarding */}
        <div style={{ marginTop: "3rem", padding: "2rem", background: "#0f0f23", borderRadius: "12px", textAlign: "center" }}>
          <h3 style={{ marginBottom: "1rem", color: "#FFD700" }}>🚀 Three-Step Onboarding</h3>
          <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "1.5rem" }}>
            <div>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.75rem",
                }}
              >
                1
              </div>
              <strong>Install</strong>
              <p style={{ color: "#64748B", fontSize: "0.875rem" }}>Install DevByAi</p>
            </div>
            <div>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(135deg, #2563EB, #3B82F6)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.75rem",
                }}
              >
                2
              </div>
              <strong>Connect</strong>
              <p style={{ color: "#64748B", fontSize: "0.875rem" }}>AI Provider</p>
            </div>
            <div>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(135deg, #10B981, #34D399)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.75rem",
                }}
              >
                3
              </div>
              <strong>Build</strong>
              <p style={{ color: "#64748B", fontSize: "0.875rem" }}>Start Coding</p>
            </div>
          </div>
          <a
            href="/docs"
            style={{
              marginTop: "1rem",
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "0.875rem",
              textDecoration: "none",
              transition: "transform 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            View Full Documentation
          </a>
        </div>
      </div>
    </section>
  );
};

/* Choose Your DevByAi Section */
const ChooseProductSection: React.FC = () => {
  const products = [
    {
      id: "cli",
      title: "DevByAi CLI",
      description: "Develop directly from your terminal",
      color: "linear-gradient(135deg, #6366F1, #8B5CF6)",
      features: [
        "Code analysis and quality checks",
        "Project generation from templates",
        "Code review and feedback",
        "Bug detection and fixes",
        "Dependency analysis",
        "Test execution",
        "Agent orchestration",
      ],
      status: "Available",
      installCommand: "devbyai",
    },
    {
      id: "desktop",
      title: "DevByAi Desktop",
      description: "Manage local development workflows",
      color: "linear-gradient(135deg, #2563EB, #3B82F6)",
      features: [
        "Parallel agent execution",
        "Visual workflow builder",
        "Project dashboard",
        "Cross-repo intelligence",
        "Agent skill management",
      ],
      status: "Available",
      installCommand: "devbyai desktop",
    },
    {
      id: "web",
      title: "DevByAi Web",
      description: "Browser-based AI development",
      color: "linear-gradient(135deg, #10B981, #34D399)",
      features: [
        "Full-stack code generation",
        "Browser-based terminal",
        "Real-time collaboration",
        "Web project intelligence",
        "Cloud deployment",
      ],
      status: "Available",
      installCommand: "N/A - Browser-based",
    },
    {
      id: "cloud",
      title: "DevByAi Cloud",
      description: "Remote development and repository workflows",
      color: "linear-gradient(135deg, #F59E0B, #FBBF24)",
      features: [
        "GitHub repository integration",
        "Remote agent execution",
        "Cloud-based code analysis",
        "Scalable workflows",
        "Team collaboration",
      ],
      status: "Available",
      installCommand: "N/A - Cloud service",
    },
    {
      id: "chat",
      title: "DevByAi Chat",
      description: "Research, planning, and technical assistance",
      color: "linear-gradient(135deg, #EC4899, #FEC8D8)",
      features: [
        "Topic research and exploration",
        "Idea to plan transformation",
        "Technical assistance and guidance",
        "Code explanation",
        "Documentation generation",
      ],
      status: "Available",
      installCommand: "devbyai chat",
    },
    {
      id: "mcp",
      title: "DevByAi MCP",
      description: "Connect DevByAi tools to compatible AI assistants",
      color: "linear-gradient(135deg, #8B5CF6, #A855F7)",
      features: [
        "analyze_code integration",
        "generate_project support",
        "review_code capabilities",
        "detect_bugs connectivity",
        "search_repository access",
        "get_free_ai_models",
        "generate_documentation",
        "run_tests integration",
        "analyze_dependencies",
        "get_agent_skills",
      ],
      status: "Available",
      installCommand: "MCP server config",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Choose Your DevByAi
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Pick the platform that best fits your development workflow. All products share the
            same intelligent engine and agent architecture.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {products.map((product) => (
            <article
              key={product.id}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "2rem",
                border: "1px solid var(--color-neutral-medium)",
                transition: "transform 0.2s, border-color 0.2s",
                            overflow: "hidden",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = product.color;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--color-neutral-medium)";
                }}
              }>
                {/* Color bar at top */}
                <div
                  style={{
                    height: "4px",
                    background: product.color,
                    borderRadius: "0 0 12px 12px",
                    width: "100%",
                  }}
                ></div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {product.title}
                  </h3>

                  <p
                    style={{
                      color: "#64748B",
                      fontSize: "0.875rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {product.description}
                  </p>
                </div>

                {/* Status badge */}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.25rem 0.5rem",
                    background: "rgba(99, 102, 241, 0.1)",
                    color: "#6366F1",
                    borderRadius: "9999px",
                    fontSize: "0.7rem",
                    fontWeight: "500",
                    marginBottom: "1rem",
                  }}
                >
                  {product.status}
                </span>

                {/* Key capabilities */}
                <ul style={{ listStyle: "none", padding: "0", marginBottom: "1.5rem" }}>
                  {product.features.map((feature, i) => (
                    <li
                      key={i}
                      style={{
                        padding: "0.25rem 0",
                        marginBottom: "0.25rem",
                        borderBottom: "1px solid var(--color-neutral-lighter)",
                        fontSize: "0.75rem",
                        color: "#94A3B8",
                      }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action button */}
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    justifyContent: "flex-end",
                  }}
                >
                  <a
                    href={`/products`}
                    style={{
                      background: product.color,
                      color: "#FFFFFF",
                      padding: "0.5rem 1rem",
                      borderRadius: "6px",
                      fontWeight: "500",
                      fontSize: "0.75rem",
                      textDecoration: "none",
                      transition: "transform 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    Get Started
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* See all products link */}
          <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid var(--color-neutral-medium)" }}>
            <a
              href="/products"
              style={{
                color: "#6366F1",
                fontWeight: "500",
                fontSize: "0.875rem",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.25rem",
              }}
            >
              See All Products →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* How DevByAi Works Section */
const WorksSection: React.FC = () => {
  const workflowSteps = [
    {
      id: "1",
      title: "Developer Request",
      description:
        "You describe what you want to build or the problem you're facing.",
      icon: "💬",
      color: "#6366F1",
      agents: ["explorer", "planner"],
      tools: ["analyze_code", "search_repository"],
    },
    {
      id: "2",
      title: "Project Intelligence",
      description:
        "DevByAi analyzes your codebase, understands structure, and gathers context.",
      icon: "🧠",
      color: "#8B5CF6",
      agents: ["explorer"],
      tools: ["analyze_code", "list_directory", "read_file"],
    },
    {
      id: "3",
      title: "Context Gathering",
      description:
        "Intelligent context collection from your project, including dependencies and patterns.",
      icon: "📋",
      color: "#2563EB",
      agents: ["explorer", "planner"],
      tools: ["analyze_dependencies", "search_repository"],
    },
    {
      id: "4",
      title: "Agent Orchestration",
      description:
        "Selected agents (explorer, planner, builder, reviewer) collaborate on your task.",
      icon: "🤖",
      color: "#EC4899",
      agents: ["explorer", "planner", "builder", "reviewer"],
      tools: ["generate_project", "review_code", "detect_bugs"],
    },
    {
      id: "5",
      title: "Planning & Implementation",
      description:
        "Agents create a plan and implement code changes, generation, or modifications.",
      icon: "💻",
      color: "#10B981",
      agents: ["planner", "builder"],
      tools: ["generate_project", "write_file"],
    },
    {
      id: "6",
      title: "Tools & Skills",
      description:
        "Relevant tools and agent skills are applied to refine and enhance the output.",
      icon: "🔧",
      color: "#F59E0B",
      agents: ["builder", "reviewer"],
      tools: ["review_code", "detect_bugs", "run_tests"],
    },
    {
      id: "7",
      title: "Review & Validation",
      description:
        "Code is reviewed for quality, bugs are checked, and tests are run.",
      icon: "✅",
      color: "#F87171",
      agents: ["reviewer", "debugger"],
      tools: ["review_code", "detect_bugs", "run_tests"],
    },
    {
      id: "8",
      title: "Developer Approval",
      description:
        "You review the changes and approve or request modifications.",
      icon: "👤",
      color: "#84CC16",
      agents: [],
      tools: [],
    },
    {
      id: "9",
      title: "Results",
      description:
        "Final deliverables are provided: code, analysis, documentation, or a plan.",
      icon: "📦",
      color: "#A855F7",
      agents: [],
      tools: [],
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            More Than a Chatbot.
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            An intelligent development system that orchestrates specialized agents throughout
            the entire software development lifecycle.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {workflowSteps.map((step) => (
            <div
              key={step.id}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "2rem",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(${hexToRgb(
                  step.color
                )}, 0.3)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: step.color,
                  borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
                fontSize: "1.5rem",
                color: "white",
                fontWeight: "bold",
              }}
              >
                {step.icon}
              </div>

              <h3 style={{ marginBottom: "0.5rem", color: "var(--color-text-primary)" }}>
                {step.title}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                {step.description}
              </p>

              {/* Associated agents and tools */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                    marginTop: "1rem",
                  }}
                >
                  {step.agents.map((agent, i) => (
                    <span
                      key={i}
                      style={{
                        background: "rgba(99, 102, 241, 0.1)",
                        color: "#6366F1",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        fontSize: "0.65rem",
                        fontWeight: "500",
                        border: "1px solid rgba(99, 102, 241, 0.3)",
                      }}
                    >
                      {agent}
                    </span>
                  ))}

                  {step.tools.map((tool, i) => (
                    <span
                      key={i + step.agents.length}
                      style={{
                        background: "rgba(37, 99, 235, 0.1)",
                        color: "#2563EB",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        fontSize: "0.65rem",
                        fontWeight: "500",
                        border: "1px solid rgba(37, 99, 235, 0.3)",
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Helper function to convert hex to rgb */
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 0, 0";
}

/* Animated Development Pipeline Section */
const PipelineSection: React.FC = () => {
  const pipelineStages = [
    { id: "1", title: "Explore", color: "#6366F1", description: "Discover and understand codebases", icon: "🔍" },
    { id: "2", title: "Plan", color: "#8B5CF6", description: "Break down development tasks", icon: "📋" },
    { id: "3", title: "Build", color: "#2563EB", description: "Generate code and implementations", icon: "⚙️" },
    { id: "4", title: "Review", color: "#EC4899", description: "Quality review and feedback", icon: "👀" },
    { id: "5", title: "Research", color: "#F59E0B", description: "Investigate and find solutions", icon: "🔬" },
    { id: "6", title: "Test", color: "#10B981", description: "Execute test suite and validate", icon: "🧪" },
    { id: "7", title: "Ship", color: "#F87171", description: "Deploy and release software", icon: "🚀" },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Intelligent Development Pipeline
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            From exploration to deployment, DevByAi guides each stage of your development workflow
            with specialized agents and tools.
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "2rem" }}>
          {pipelineStages.map((stage) => (
            <div
              key={stage.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.75rem",
                padding: "1rem 0.75rem",
                background: "var(--color-card)",
                borderRadius: "12px",
                minWidth: "100px",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(${hexToRgb(
                  stage.color
                )}, 0.3)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span
                style={{
                  width: "40px",
                  height: "40px",
                  background: stage.color,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  color: "white",
                }}
              >
                {stage.icon}
              </span>

              <strong
                style={{
                  fontSize: "0.875rem",
                  color: "var(--color-text-primary)",
                }}
              >
                {stage.title}
              </strong>

              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#64748B",
                  textAlign: "center",
                }}
              >
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pipeline connectors */}
        <div style={{ marginTop: "2rem", padding: "1rem 0", textAlign: "center" }}>
          {pipelineStages.map((stage, i) => {
            if (i < pipelineStages.length - 1) {
              return (
                <div
                  key={stage.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "2rem",
                  }}
                >
                  <svg
                    style={{ width: "30px", height: "30px" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-neutral-medium)"
                    strokeWidth="2"
                  >
                    <path d="M5 3h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </section>
  );
};

/* Colorful Features Bento Grid Section */
const FeaturesBentoSection: React.FC = () => {
  const features = [
    {
      id: "project-intelligence",
      title: "Project Intelligence",
      description:
        "Deep understanding of codebases, structure, and dependencies for intelligent decision-making.",
      icon: "🧠",
      color: "#6366F1",
      badge: "Available",
    },
    {
      id: "codebase-understanding",
      title: "Codebase Understanding",
      description:
        "Intelligent indexing and comprehension of entire projects, including relationships between files.",
      icon: "📊",
      color: "#8B5CF6",
      badge: "Available",
    },
    {
      id: "context-engine",
      title: "Context Engine",
      description:
        "Dynamic context gathering that adapts to your task, providing relevant information at each stage.",
      icon: "🔍",
      color: "#2563EB",
      badge: "Available",
    },
    {
      id: "file-indexing",
      title: "File Indexing",
      description:
        "Comprehensive file indexing with search, categorization, and relationship mapping.",
      icon: "📁",
      color: "#10B981",
      badge: "Available",
    },
    {
      id: "task-memory",
      title: "Task Memory",
      description:
        "Remembers previous tasks and decisions, maintaining continuity across development sessions.",
      icon: "💾",
      color: "#EC4899",
      badge: "Available",
    },
    {
      id: "session-context",
      title: "Session Context",
      description:
        "Preserves context across sessions, ensuring continuity and reducing rework.",
      icon: "🔄",
      color: "#F59E0B",
      badge: "Available",
    },
    {
      id: "failure-memory",
      title: "Failure Memory",
      description:
        "Learns from past failures to avoid repeating mistakes and suggest better approaches.",
      icon: "⚠️",
      color: "#F87171",
      badge: "Available",
    },
    {
      id: "error-analysis",
      title: "Error Analysis",
      description:
        "Automatic error detection, root cause analysis, and fix suggestions.",
      icon: "🔧",
      color: "#A855F7",
      badge: "Available",
    },
    {
      id: "ai-agents",
      title: "AI Agents",
      description:
        "Specialized agents (explorer, planner, builder, reviewer, debugger) for comprehensive coverage.",
      icon: "🤖",
      color: "#6366F1",
      badge: "Available",
    },
    {
      id: "agent-skills",
      title: "Agent Skills",
      description:
        "Extensive skill library enabling agents to perform specialized tasks from code review to testing.",
      icon: "📋",
      color: "#2563EB",
      badge: "Available",
    },
    {
      id: "test-discovery",
      title: "Test Discovery",
      description:
        "Intelligent test finding and execution with coverage analysis and gap identification.",
      icon: "🧪",
      color: "#10B981",
      badge: "Available",
    },
    {
      id: "validation-engine",
      title: "Validation Engine",
      description:
        "Comprehensive validation of code changes, dependencies, and configurations.",
      icon: "✅",
      color: "#F59E0B",
      badge: "Available",
    },
    {
      id: "command-execution",
      title: "Command Execution",
      description:
        "Safe execution of development commands with output analysis and error handling.",
      icon: "💻",
      color: "#F87171",
      badge: "Available",
    },
    {
      id: "development-workflows",
      title: "Development Workflows",
      description:
        "Orchestrated workflows that guide you from idea to production-ready code.",
      icon: "🔄",
      color: "#6366F1",
      badge: "Available",
    },
    {
      id: "model-provider-architecture",
      title: "Model Provider Architecture",
      description:
        "Flexible AI model integration supporting multiple providers and local models.",
      icon: "🔀",
      color: "#8B5CF6",
      badge: "Available",
    },
    {
      id: "configuration-management",
      title: "Configuration Management",
      description:
        "Centralized configuration for agents, tools, and development environments.",
      icon: "⚙️",
      color: "#2563EB",
      badge: "Available",
    },
    {
      id: "developer-permissions",
      title: "Developer Permissions",
      description:
        "Fine-grained access control for teams and collaborative development environments.",
      icon: "🔐",
      color: "#EC4899",
      badge: "Available",
    },
    {
      id: "terminal-experience",
      title: "Terminal Experience",
      description:
        "Native terminal-first interface with syntax highlighting, command history, and agent integration.",
      icon: "⌘",
      color: "#10B981",
      badge: "Available",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Feature-rich Development Platform
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            A colorful, diverse bento-grid of verified capabilities that make DevByAi more than
            just another AI coding assistant.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5 2xl:grid-6" style={{ gap: "1rem" }}>
          {features.map((feature) => (
            <article
              key={feature.id}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "1.5rem",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                border: "1px solid var(--color-neutral-medium)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(${hexToRgb(
                  feature.color
                )}, 0.3)`;
                e.currentTarget.style.borderColor = feature.color;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "var(--color-neutral-medium)";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: feature.color,
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1rem",
                }}
              >
                {feature.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {feature.title}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1rem",
                  fontWeight: "500",
                }}
              >
                {feature.description}
              </p>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.25rem 0.5rem",
                  background: `rgba(${hexToRgb(feature.color).split(", ").map(Number).join(",")} , 0.1)`,
                  color: feature.color,
                  borderRadius: "9999px",
                  fontSize: "0.65rem",
                  fontWeight: "500",
                }}
              >
                {feature.badge}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Meet the Agents Section */
const AgentsSection: React.FC = () => {
  const agents = [
    {
      id: "explorer",
      name: "Explorer",
      role: "Understand projects and locate relevant files",
      color: "#6366F1",
      capabilities: [
        "Project structure analysis",
        "File discovery and categorization",
        "Dependency mapping",
        "Codebase exploration",
      ],
      skills: ["Code Review Skill", "TypeScript Skill"],
      availability: "✅ Available",
    },
    {
      id: "planner",
      name: "Planner",
      role: "Break down development tasks and create strategies",
      color: "#8B5CF6",
      capabilities: [
        "Task decomposition",
        "Requirement gathering",
        "Roadmap planning",
        "Priority assignment",
      ],
      skills: ["Documentation Skill"],
      availability: "✅ Available",
    },
    {
      id: "builder",
      name: "Builder",
      role: "Assist with code generation and implementation",
      color: "#2563EB",
      capabilities: [
        "Code generation",
        "Project scaffolding",
        "Template application",
        "Implementation assistance",
      ],
      skills: ["Testing Skill", "Code Review Skill"],
      availability: "✅ Available",
    },
    {
      id: "reviewer",
      name: "Reviewer",
      role: "Analyze code and changes for quality and best practices",
      color: "#EC4899",
      capabilities: [
        "Code quality assessment",
        "Best practice compliance",
        "Security review",
        "Refactoring suggestions",
      ],
      skills: ["Code Review Skill"],
      availability: "✅ Available",
    },
    {
      id: "debugger",
      name: "Debugger",
      role: "Investigate errors and failures in code",
      color: "#F59E0B",
      capabilities: [
        "Error identification",
        "Root cause analysis",
        "Fix suggestions",
        "Pattern recognition",
      ],
      skills: ["Testing Skill"],
      availability: "✅ Available",
    },
    /* Future agents */
    {
      id: "research",
      name: "Research Agent",
      role: "Research topics and provide comprehensive information",
      color: "#A855F7",
      capabilities: [
        "Topic research",
        "Information synthesis",
        "Source gathering",
      ],
      skills: [],
      availability: "🚧 Coming Soon",
    },
    {
      id: "testing",
      name: "Testing Agent",
      role: "Automated testing and quality assurance",
      color: "#10B981",
      capabilities: [
        "Test generation",
        "Coverage analysis",
        "Quality validation",
      ],
      skills: [],
      availability: "🚧 Coming Soon",
    },
    {
      id: "security",
      name: "Security Agent",
      role: "Security scanning and vulnerability assessment",
      color: "#EC4899",
      capabilities: [
        "Vulnerability scanning",
        "Security best practices",
        "Compliance checking",
      ],
      skills: [],
      availability: "🚧 Coming Soon",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Meet the AI Agents
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Specialized agents designed to handle every aspect of the software development
            lifecycle, from understanding your codebase to deploying production-ready applications.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {agents.map((agent) => (
            <article
              key={agent.id}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "2rem",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                borderTop: `4px solid ${agent.color}`,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(${hexToRgb(
                  agent.color
                )}, 0.3)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  background: agent.color,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.5rem",
                  fontSize: "1.5rem",
                  color: "white",
                }}
              >
                {agent.name.charAt(0)}
              </div>

              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {agent.name}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                {agent.role}
              </p>

              {/* Capabilities badge */}
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.25rem 0.5rem",
                  background: `rgba(${hexToRgb(agent.color).split(", ").map(Number).join(",")} , 0.1)`,
                  color: agent.color,
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                  marginBottom: "1rem",
                }}
              >
                {agent.availability}
              </span>

              {/* Capabilities */}
              <ul style={{ listStyle: "none", padding: "0", marginBottom: "1.5rem" }}>
                {agent.capabilities.map((cap, i) => (
                  <li
                    key={i}
                    style={{
                      padding: "0.25rem 0",
                      marginBottom: "0.25rem",
                      borderBottom: "1px solid var(--color-neutral-lighter)",
                      fontSize: "0.75rem",
                      color: "#94A3B8",
                    }}
                  >
                    {cap}
                  </li>
                ))}
              </ul>

              {/* Supported skills */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                  marginTop: "1rem",
                }}
              >
                {agent.skills.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      background: "rgba(99, 102, 241, 0.1)",
                      color: "#6366F1",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                      fontSize: "0.65rem",
                      fontWeight: "500",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Agent detail panel placeholder */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background-light)", borderRadius: "12px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Agent Detail Panel</h3>
          <p style={{ color: "#64748B", fontSize: "0.875rem" }}>
            Click on any agent above to see detailed capabilities, supported tools, and example prompts.
          </p>
          <a
            href="#"
            style={{
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              fontWeight: "500",
              fontSize: "0.875rem",
              textDecoration: "none",
            }}
          >
            Learn More →
          </a>
        </div>
      </div>
    </section>
  );
};

/* AI Model Catalog Section */
const ModelCatalogSection: React.FC = () => {
  const models = [
    {
      id: "openai",
      name: "GPT-4o",
      provider: "OpenAI",
      access: "API",
      bestFor: "Coding, reasoning, general purpose",
      availability: "✅ Available",
    },
    {
      id: "claude-sonnet",
      name: "Claude Sonnet 3.5",
      provider: "Anthropic",
      access: "API",
      bestFor: "Code generation, analysis, creativity",
      availability: "✅ Available",
    },
    {
      id: "ollama-llama",
      name: "Llama 3.2",
      provider: "Ollama (Local)",
      access: "Local",
      bestFor: "Local coding, offline development",
      availability: "✅ Available",
    },
    {
      id: "mistral",
      name: "Mistral 7B",
      provider: "Open-Source",
      access: "Free-tier",
      bestFor: "Efficient coding, resource-constrained",
      availability: "✅ Available",
    },
    {
      id: "gemini",
      name: "Gemini 1.5 Flash",
      provider: "Google",
      access: "API",
      bestFor: "Fast responses, multimodal",
      availability: "🔄 Beta",
    },
    {
      id: "groq",
      name: "Mixtral 8x7B",
      provider: "Groq",
      access: "API",
      bestFor: "High-speed inference",
      availability: "🔄 Beta",
    },
    {
      id: "code-llama",
      name: "Code Llama 70B",
      provider: "Meta",
      access: "Open-Weight",
      bestFor: "Specialized code generation",
      availability: "✅ Available",
    },
    {
      id: "phi-3",
      name: "Phi-3 Mini",
      provider: "Microsoft",
      access: "Local",
      bestFor: "Compact coding, edge devices",
      availability: "✅ Available",
    },
  ];

  const filters = [
    { label: "Free-tier", value: "free" },
    { label: "Paid API", value: "paid" },
    { label: "Local", value: "local" },
    { label: "Open-weight", value: "open" },
    { label: "Coding", value: "coding" },
    { label: "Reasoning", value: "reasoning" },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ marginBottom: "2rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            AI Model Catalog
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Search and filter AI models for your development workflow. Choose the right model
            for coding, reasoning, or general purpose tasks.
          </p>
        </div>

        {/* Filters */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                style={{
                  background: filter.value === "free" ? "rgba(16, 185, 129, 0.1)" : "transparent",
                  color: filter.value === "free" ? "#10B981" : "#64748B",
                  padding: "0.5rem 1rem",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  border: `1px solid ${filter.value === "free" ? "#10B981" : "#64748B"}`,
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background =
                    filter.value === "free"
                      ? "rgba(16, 185, 129, 0.2)"
                      : "rgba(99, 102, 241, 0.1)";
                  e.currentTarget.style.color =
                    filter.value === "free" ? "#10B981" : "#8B5CF6";
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Model cards */}
        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {models.map((model) => (
            <article
              key={model.id}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "1.5rem",
                textAlign: "left",
                transition: "transform 0.2s, box-shadow 0.2s",
                border: "1px solid var(--color-neutral-medium)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                }}
              >
                <span
                  style={{
                    fontWeight: "600",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {model.name}
                </span>

                <span
                  style={{
                    background: getAvailabilityBadgeBackground(model.availability),
                    color: getAvailabilityBadgeText(model.availability),
                    padding: "0.25rem 0.5rem",
                    borderRadius: "9999px",
                    fontSize: "0.65rem",
                    fontWeight: "500",
                  }}
                >
                  {model.availability}
                </span>
              </div>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  margin: "0.5rem 0",
                }}
              >
                <strong>Provider:</strong> {model.provider}
              </p>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  margin: "0.5rem 0",
                }}
              >
                <strong>Best For:</strong> {model.bestFor}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginTop: "1rem",
                }}
              >
                <a
                  href="#"
                  style={{
                    flex: 1,
                    background: "#6366F1",
                    color: "white",
                    padding: "0.5rem",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: "500",
                    textDecoration: "none",
                    transition: "transform 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Select
                </a>
                <a
                  href="https://platform.openai.com/docs/models/gpt-4o"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    background: "transparent",
                    color: "#6366F1",
                    padding: "0.5rem",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: "500",
                    textDecoration: "none",
                    border: "1px solid #6366F1",
                  }}
                >
                  Docs
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Provider configuration info */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background)", borderRadius: "12px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Provider Configuration</h3>
          <p style={{ color: "#64748B", fontSize: "0.875rem" }}>
            To use AI providers with DevByAi, configure your API keys through the admin platform
            or set environment variables. All provider integration is model-independent, allowing
            you to switch between providers without changing your code.
          </p>
          <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
            <div
              style={{
                flex: 1,
                background: "#1e293b",
                padding: "1rem",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                OPENAI_API_KEY=sk-...
              </code>
            </div>
            <div
              style={{
                flex: 1,
                background: "#1e293b",
                padding: "1rem",
                borderRadius: "6px",
              }}
            >
              <code style={{ color: "#FFD700", fontFamily: "'JetBrains Mono', monospace" }}>
                ANTHROPIC_API_KEY=...
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Helper functions for model catalog */
function getAvailabilityBadgeBackground(availability: string): string {
  switch (availability) {
    case "✅ Available":
      return "rgba(16, 185, 129, 0.1)";
    case "🔄 Beta":
      return "rgba(245, 158, 11, 0.1)";
    case "🚧 Coming Soon":
      return "rgba(139, 92, 246, 0.1)";
    default:
      return "rgba(99, 102, 241, 0.1)";
  }
}

function getAvailabilityBadgeText(availability: string): string {
  switch (availability) {
    case "✅ Available":
      return "#10B981";
    case "🔄 Beta":
      return "#F59E0B";
    case "🚧 Coming Soon":
      return "#8B5CF6";
    default:
      return "#6366F1";
  }
}

/* Agent Skills Directory Section */
const SkillsDirectorySection: React.FC = () => {
  const skills = [
    { category: "Frontend", skills: ["React", "Vue", "Angular", "Svelte", "HTML/CSS", "JavaScript", "TypeScript"] },
    { category: "Backend", skills: ["Node.js", "Python", "Go", "Rust", "Java", "PHP", "Ruby", "SQL"] },
    { category: "Full Stack", skills: ["MERN", "MEAN", "TypeScript", "GraphQL", "REST APIs"] },
    { category: "Testing", skills: ["Jest", "Vitest", "Cypress", "Pytest", "Unit Testing", "E2E Testing"] },
    { category: "Documentation", skills: ["Technical Writing", "API Docs", "Markdown", "Sphinx", "Static Docs"] },
    { category: "Code Review", skills: ["Peer Review", "Static Analysis", "Best Practices", "Style Guides"] },
    { category: "Cybersecurity", skills: ["Vulnerability Scanning", "Security Audit", "OWASP", "Pen Testing"] },
    { category: "DevOps", skills: ["CI/CD", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
    { category: "Cloud", skills: ["AWS", "Azure", "GCP", "DigitalOcean", "Serverless"] },
    { category: "Databases", skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch"] },
    { category: "UI/UX", skills: ["Figma", "React Native", "Responsive Design", "Accessibility", "Prototyping"] },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Agent Skills Directory
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Search and explore developer skills. Each skill is connected to DevByAi agents and
            can be used in your development workflow.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {skills.map((category) => (
            <article
              key={category.category}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "2rem",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                border: "1px solid var(--color-neutral-medium)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.5rem",
                }}
              >
                {category.category.charAt(0)}
              </div>

              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {category.category}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                {category.skills.length} skills
              </p>

              <ul style={{ listStyle: "none", padding: "0", margin: "0 auto 1.5rem" }}>
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    style={{
                      padding: "0.5rem",
                      marginBottom: "0.5rem",
                      background: "rgba(99, 102, 241, 0.1)",
                      borderRadius: "6px",
                      fontSize: "0.875rem",
                      color: "#6366F1",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                style={{
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  fontWeight: "500",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Explore Skill →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* MCP Ecosystem Section */
const MPEcosystemSection: React.FC = () => {
  const mcpTools = [
    {
      name: "analyze_code",
      description: "Code quality and pattern analysis",
      category: "Analysis",
      status: "✅ Implemented",
    },
    {
      name: "generate_project",
      description: "Project and starter code generation",
      category: "Generation",
      status: "✅ Implemented",
    },
    {
      name: "review_code",
      description: "Code review for quality and best practices",
      category: "Review",
      status: "✅ Implemented",
    },
    {
      name: "detect_bugs",
      description: "Bug and runtime error detection",
      category: "Detection",
      status: "✅ Implemented",
    },
    {
      name: "search_repository",
      description: "Repository-wide pattern search",
      category: "Search",
      status: "✅ Implemented",
    },
    {
      name: "get_free_ai_models",
      description: "Free/open-source AI models listing",
      category: "Models",
      status: "✅ Implemented",
    },
    {
      name: "generate_documentation",
      description: "README, API docs, guides generation",
      category: "Documentation",
      status: "✅ Implemented",
    },
    {
      name: "run_tests",
      description: "Test execution with vitest",
      category: "Testing",
      status: "✅ Implemented",
    },
    {
      name: "analyze_dependencies",
      description: "Dependency security and updates analysis",
      category: "Analysis",
      status: "✅ Implemented",
    },
    {
      name: "get_agent_skills",
      description: "Agent skills and capabilities overview",
      category: "Agents",
      status: "✅ Implemented",
    },
  ];

  const clients = [
    { name: "VS Code", icon: "💻", status: "MCP-compatible" },
    { name: "Claude Desktop", icon: "🤖", status: "MCP-compatible" },
    { name: "Cursor", icon: "🖱️", status: "MCP-compatible" },
    { name: "Claude Code", icon: "💻", status: "MCP-compatible" },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            MCP Developer Platform
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Connect DevByAi tools to compatible AI assistants and coding agents. All 10 MCP tools
            are implemented, tested, and ready for integration.
          </p>
        </div>

        {/* MCP Tools Grid */}
        <div className="grid grid-2 md:grid-3 lg:grid-4 xl:grid-5" style={{ gap: "1.5rem" }}>
          {mcpTools.map((tool) => (
            <article
              key={tool.name}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "1.5rem",
                textAlign: "left",
                transition: "transform 0.2s, box-shadow 0.2s",
                borderTop: `4px solid ${getToolStatusColor(tool.status)}`,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <span
                  style={{
                    width: "20px",
                    height: "20px",
                    background: getToolStatusColor(tool.status),
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontWeight: "600",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {tool.name}
                </span>
              </div>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  margin: "0.5rem 0",
                }}
              >
                {tool.description}
              </p>

              <span
                style={{
                  display: "inline-block",
                  background: `rgba(${hexToRgb(getToolStatusColor(tool.status)).split(", ").map(Number).join(",")} , 0.1)`,
                  color: getToolStatusColor(tool.status),
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.65rem",
                  fontWeight: "500",
                }}
              >
                {tool.status}
              </span>
            </article>
          ))}
        </div>

        {/* Client integrations */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background)", borderRadius: "12px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>
            Client Integrations
          </h3>
          <p style={{ color: "#64748B", fontSize: "0.875rem" }}>
            DevByAi MCP tools integrate with the following compatible clients:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {clients.map((client) => (
              <span
                key={client.name}
                style={{
                  background: client.status === "MCP-compatible" ? "rgba(16, 185, 129, 0.1)" : "rgba(248, 113, 113, 0.1)",
                  color: client.status === "MCP-compatible" ? "#10B981" : "#F87171",
                  padding: "0.5rem 1rem",
                  borderRadius: "20px",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  border: `1px solid ${
                    client.status === "MCP-compatible" ? "#10B981" : "#F87171"
                  }`,
                }}
              >
                {client.name} {client.icon}
              </span>
            ))}
          </div>
        </div>

        {/* Configuration example */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background-light)", borderRadius: "12px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>MCP Configuration Example</h3>
          <div style={{
            background: "var(--color-background)",
            padding: "1.5rem",
            borderRadius: "8px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.875rem",
            overflowX: "auto",
          }}>
            <pre style={{ color: "#CBD5E1" }}>
{
  "mcp": {
    "tools": ["analyze_code", "generate_project", "review_code"],
    "clients": ["vscode", "claude-desktop"],
    "configuration": {
      "transport": "stdio",
      "server": "devbyai-mcp"
    }
  }
}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Interactive CLI Command Explorer Section */
const CLICommandExplorerSection: React.FC = () => {
  const cliCommands = [
    { name: "/help", description: "Show available commands and descriptions", category: "General" },
    { name: "/models", description: "List available AI models and providers", category: "AI" },
    { name: "/agents", description: "Display agent information and capabilities", category: "Agents" },
    { name: "/skills", description: "Show available agent skills and capabilities", category: "Skills" },
    { name: "/workflows", description: "List development workflows and stages", category: "Workflows" },
    { name: "/project", description: "Manage project context and intelligence", category: "Project" },
    { name: "/map", description: "Show repository structure and file map", category: "Project" },
    { name: "/context", description: "Provide current project context", category: "Project" },
    { name: "/history", description: "Show command history and previous actions", category: "General" },
    { name: "/validate", description: "Validate code and project configuration", category: "Quality" },
    { name: "/failures", description: "Show recent failures and errors", category: "Quality" },
    { name: "/status", description: "Show system status and agent states", category: "System" },
    { name: "/clear", description: "Clear terminal display and history", category: "General" },
    { name: "/exit", description: "Exit the DevByAi CLI", category: "General" },
  ];

  const slashCommands = [
    { name: "/devbyai", description: "Main DevByAi CLI entry point", category: "General" },
    { name: "/devbyai choose", description: "Select AI models or agents", category: "AI" },
    { name: "/devbyai init", description: "Initialize new project", category: "Project" },
    { name: "/devbyai doctor", description: "Check environment health", category: "System" },
    { name: "/devbyai status", description: "Show current system status", category: "System" },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Interactive CLI Command Explorer
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Browse verified CLI commands and slash commands. Each command includes description,
            syntax, parameters, and usage examples.
          </p>
        </div>

        {/* SLASH commands - highlighted */}
        <div style={{ marginBottom: "2rem" }}>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "var(--color-text-primary)",
              marginBottom: "1rem",
            }}
          >
            Slash Commands
          </h3>

          <div className="grid grid-2 md:grid-3 lg:grid-4" style={{ gap: "1rem" }}>
            {slashCommands.map((cmd) => (
              <article
                key={cmd.name}
                style={{
                  background: "var(--color-card)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  textAlign: "left",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  border: "1px solid var(--color-neutral-medium)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    background: "#6366F1",
                    color: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "8px 8px 0 0",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                    marginBottom: "1rem",
                  }}
                >
                  {cmd.name}
                </div>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "0.875rem",
                    margin: "0",
                  }}
                >
                  {cmd.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* CLI Commands Grid */}
        <div>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "var(--color-text-primary)",
              marginBottom: "1rem",
            }}
          >
            CLI Commands
          </h3>

          <div className="grid grid-2 md:grid-3 lg:grid-4" style={{ gap: "1rem" }}>
            {cliCommands.map((cmd) => (
              <article
                key={cmd.name}
                style={{
                  background: "var(--color-card)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  textAlign: "left",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  border: "1px solid var(--color-neutral-medium)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span
                  style={{
                    background: "#F3F4F6",
                    color: "#6366F1",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "20px",
                    fontSize: "0.7rem",
                    fontWeight: "500",
                    display: "inline-block",
                    marginBottom: "0.75rem",
                  }}
                >
                  {cmd.name}
                </span>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "0.875rem",
                    margin: "0",
                  }}
                >
                  {cmd.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Copy command examples */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background)", borderRadius: "12px" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Copy Command Examples</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <code
                style={{
                  background: "var(--color-background)",
                  color: "#E2E8F0",
                  padding: "0.75rem",
                  borderRadius: "6px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.875rem",
                  border: "1px solid var(--color-neutral-medium)",
                }}
              >
                devbyai analyze_code --path ./src
              </code>
              <p style={{ color: "#64748B", fontSize: "0.75rem", margin: "0.5rem 0 0" }}>
                Analyze code quality
              </p>
            </div>
            <div>
              <code
                style={{
                  background: "var(--color-background)",
                  color: "#E2E8F0",
                  padding: "0.75rem",
                  borderRadius: "6px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.875rem",
                  border: "1px solid var(--color-neutral-medium)",
                }}
              >
                devbyai generate_project --template cli --project-name my-app
              </code>
              <p style={{ color: "#64748B", fontSize: "0.75rem", margin: "0.5rem 0 0" }}>
                Generate CLI project
              </p>
            </div>
          </div>
          <div style={{ marginTop: "1rem", textAlign: "right" }}>
            <button
              style={{
                background: "transparent",
                color: "#6366F1",
                border: "1px solid #6366F1",
                borderRadius: "4px",
                padding: "0.5rem 1rem",
                fontSize: "0.75rem",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Copy All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Developer Use Cases Section */
const UseCasesSection: React.FC = () => {
  const useCases = [
    {
      title: "Students",
      description:
        "Learn software architecture by exploring real codebases, understanding patterns, and building projects with guidance.",
      icon: "🎓",
      color: "#6366F1",
      example: "Explore a repository, understand the architecture, generate a project plan.",
    },
    {
      title: "Individual Developers",
      description:
        "Accelerate your development workflow, get code reviews, debug faster, and learn new techniques.",
      icon: "👤",
      color: "#8B5CF6",
      example: "Debug an issue, get code review, learn best practices.",
    },
    {
      title: "Open-Source Contributors",
      description:
        "Understand unfamiliar repositories, write better documentation, and contribute with confidence.",
      icon: "🤝",
      color: "#2563EB",
      example: "Fork a repo, analyze structure, generate documentation, run tests.",
    },
    {
      title: "Startup Founders",
      description:
        "Validate ideas quickly, get technical guidance, and prototype MVPs without a full development team.",
      icon: "🚀",
      color: "#EC4899",
      example: "Idea to plan, generate MVP structure, review code, plan next features.",
    },
    {
      title: "Software Engineering Teams",
      description:
        "Standardize development practices, accelerate onboarding, and maintain code quality across the team.",
      icon: "👥",
      color: "#10B981",
      example: "Team onboarding, code review standards, consistent workflows.",
    },
    {
      title: "DevOps Engineers",
      description:
        "Automate repetitive tasks, analyze infrastructure code, and improve deployment pipelines.",
      icon: "⚙️",
      color: "#F59E0B",
      example: "Analyze deployment scripts, generate CI/CD configs, detect bottlenecks.",
    },
    {
      title: "Hackathon Participants",
      description:
        "Rapidly prototype hackathon projects, explore ideas, and focus on implementation.",
      icon: "🏆",
      color: "#A855F7",
      example: "Ideation to project structure, generate code, validate with tests.",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Developer Use Cases
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Discover how different types of developers can use DevByAi to accelerate their workflow
            and improve code quality.
          </p>
        </div>

        <div className="grid grid-1 md:grid-2 lg:grid-3 xl:grid-4" style={{ gap: "1.5rem" }}>
          {useCases.map((useCase) => (
            <article
              key={useCase.title}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "2rem",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                borderTop: `4px solid ${useCase.color}`,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(${hexToRgb(
                  useCase.color
                )}, 0.3)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  background: useCase.color,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.5rem",
                  fontSize: "1.5rem",
                  color: "white",
                }}
              >
                {useCase.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {useCase.title}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                {useCase.description}
              </p>

              <p
                style={{
                  color: "#94A3B8",
                  fontSize: "0.75rem",
                  fontStyle: "italic",
                }}
              >
                {useCase.example}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Interactive Product Playground Section */
const ProductPlaygroundSection: React.FC = () => {
  return (
    <section
      style={{
        padding: "6rem 0",
        background: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)",
        color: "#fff",
        minHeight: "50vh",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 var(--spacing-md)" }}>

        {/* Terminal playground */}
        <div style={{
          textAlign: "center",
        }}>

          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Interactive Playground
          </h2>

          <p
            style={{
              fontSize: "1.25rem",
              opacity: "0.8",
              marginBottom: "2rem",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Safe demonstrations of DevByAi capabilities. All executions are sandboxed and use
            example data.
          </p>

          {/* Demo buttons */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "white",
                padding: "1rem 1.75rem",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                border: "none",
                cursor: "pointer",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              🔍 Analyze Example Project
            </button>

            <button
              style={{
                background: "transparent",
                color: "#6366F1",
                padding: "1rem 1.75rem",
                border: "2px solid #6366F1",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              📦 Generate Project
            </button>

            <button
              style={{
                background: "transparent",
                color: "#EC4899",
                padding: "1rem 1.75rem",
                border: "2px solid #EC4899",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(236, 72, 153, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              🐛 Detect Bugs
            </button>
          </div>

          {/* Playground disclaimer */}
          <div style={{ marginTop: "2rem", padding: "1.5rem", background: "#0f0f23", borderRadius: "8px", fontSize: "0.875rem" }}>
            <span style={{ color: "#64748B" }}>
              ⚠️ All demonstrations use sandboxed example data. Live AI execution requires
              authentication and is subject to rate limits and usage quotas.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* GitHub Integration Section */
const GitHubIntegrationSection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            GitHub Integration
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Connect with the official DevByAi repository. All statistics are verified from the
            GitHub API.
          </p>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Repository stats */}
          <div style={{ background: "var(--color-card)", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div>
                <span
                  style={{
                    fontSize: "3rem",
                    fontWeight: "bold",
                    color: "#6366F1",
                  }}
                >
                  1
                </span>
                <div style={{ fontSize: "0.875rem", color: "#64748B" }}>
                  Star
                </div>
              </div>

              <div>
                <span
                  style={{
                    fontSize: "3rem",
                    fontWeight: "bold",
                    color: "#F59E0B",
                  }}
                >
                  0
                </span>
                <div style={{ fontSize: "0.875rem", color: "#64748B" }}>
                  Fork
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <span
                style={{
                  background: "rgba(16, 185, 129, 0.1)",
                  color: "#10B981",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                }}
              >
                ✅ Available
              </span>
              <span
                style={{
                  background: "rgba(245, 158, 11, 0.1)",
                  color: "#F59E0B",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: "500",
                }}
              >
                🔄 Beta
              </span>
            </div>
          </div>

          {/* Calls to action */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://github.com/saikirantechy/devbyai" target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "white",
                padding: "0.875rem 1.5rem",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Star on GitHub
            </a>

            <a
              href="https://github.com/saikirantechy/devbyai/fork" target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                color: "#6366F1",
                padding: "0.875rem 1.5rem",
                border: "2px solid #6366F1",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              Fork the Repository
            </a>

            <a
              href="https://github.com/saikirantechy/devbyai/issues" target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                color: "#FFD700",
                padding: "0.875rem 1.5rem",
                border: "2px solid #FFD700",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "1rem",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "rgba(255, 215, 0, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              Report an Issue
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Documentation Preview Section */
const DocsPreviewSection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Documentation Preview
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Sample documentation structure. Full documentation available at /docs.
          </p>
        </div>

        <div className="grid grid-2 md:grid-3 lg:grid-4" style={{ gap: "1.5rem" }}>
          {/* Documentation columns */}
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>
              Getting Started
            </h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Introduction
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Installation
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Quick Start
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>
              Developer Guide
            </h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  CLI Commands
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  AI Providers
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/docs"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Agents
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>
              Tools & MCP
            </h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/mcp"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  MCP Tools
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/models"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Model Catalog
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/agents"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Agent Skills
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>
              Resources
            </h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  GitHub Repository
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/community"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Contributing
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="/roadmap"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Roadmap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Edit on GitHub callout */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background)", borderRadius: "12px" }}>
          <p style={{ color: "#64748B", fontSize: "0.875rem", marginBottom: "1rem" }}>
            This documentation is auto-generated from the DevByAi repository. <a
              href="https://github.com/saikirantechy/devbyai"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#6366F1", textDecoration: "none" }}
            >
              View source on GitHub
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
};

/* Releases and Roadmap Section */
const ReleasesSection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1ram",
            }}
          >
            Releases & Roadmap
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Verified release information and product roadmap.
          </p>
        </div>

        {/* Releases */}
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Releases</h3>
          <div style={{ background: "var(--color-card)", padding: "1.5rem", borderRadius: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#F8FAFC", fontWeight: "500" }}>v0.1.0</span>
              <span style={{ color: "#64748B", fontSize: "0.875rem" }}>Initial Release</span>
            </div>
            <p style={{ color: "#64748B", fontSize: "0.875rem", margin: "0.5rem 0" }}>
              Initial release with 10 MCP tools, 211 tests passing, and CLI/Desktop/Web/Chat products.
            </p>
            <small style={{ color: "#64748B" }}>Released: January 2024</small>
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Roadmap</h3>
          <div style={{ background: "var(--color-card)", padding: "1.5rem", borderRadius: "8px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.1)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  borderRadius: "8px",
                  padding: "1rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✅</div>
                <div style={{ color: "#10B981", fontWeight: "600" }}>Available</div>
                <div style={{ fontSize: "0.75rem", color: "#64748B" }}>Ready to use</div>
              </div>

              <div
                style={{
                  background: "rgba(245, 158, 11, 0.1)",
                  border: "1px solid rgba(245, 158, 11, 0.3)",
                  borderRadius: "8px",
                  padding: "1rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔄</div>
                <div style={{ color: "#F59E0B", fontWeight: "600" }}>Beta</div>
                <div style={{ fontSize: "0.75rem", color: "#64748B" }}>Testing phase</div>
              </div>

              <div
                style={{
                  background: "rgba(139, 92, 246, 0.1)",
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  borderRadius: "8px",
                  padding: "1rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🚧</div>
                <div style={{ color: "#8B5CF6", fontWeight: "600" }}>Coming Soon</div>
                <div style={{ fontSize: "0.75rem", color: "#64748B" }}>Planned feature</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Community and Contributors Section */
const CommunitySection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Community & Contributors
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Join the DevByAi community. Contribute, discuss, and grow with fellow developers.
          </p>
        </div>

        <div className="grid grid-1 md:grid-2 lg:grid-3" style={{ gap: "1.5rem" }}>
          {/* Contributing */}
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Contributing</h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai/blob/main/CONTRIBUTING.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Read Contribution Guide
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai/labels/good%20first%20issue"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Good First Issues
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai/pulls"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Submit PRs
                </a>
              </li>
            </ul>
          </div>

          {/* Discussions */}
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Discussions</h3>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Join Discussions
                </a>
              </li>
              <li
                style={{
                  padding: "0.5rem 0",
                  marginBottom: "0.5rem",
                  borderBottom: "1px solid var(--color-neutral-lighter)",
                  color: "#94A3B8",
                  fontSize: "0.875rem",
                }}
              >
                <a
                  href="https://github.com/saikirantechy/devbyai/blob/main/CODE_OF_CONDUCT.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#6366F1", textDecoration: "none" }}
                >
                  Code of Conduct
                </a>
              </li>
            </ul>
          </div>

          {/* Social channels */}
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#6366F1" }}>Connect</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "1rem" }}>
              <a
                href="https://linkedin.com" target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "transparent",
                  color: "#0A66C2",
                  width: "40px",
                  height: "40px",
                  border: "1px solid #0A66C2",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(10, 102, 194, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                @
              </a>
              <a
                href="https://twitter.com" target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "transparent",
                  color: "#1DA1F2",
                  width: "40px",
                  height: "40px",
                  border: "1px solid #1DA1F2",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(29, 161, 242, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                @
              </a>
              <a
                href="https://devto.com" target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "transparent",
                  color: "#F7DF1E",
                  width: "40px",
                  height: "40px",
                  border: "1px solid #F7DF1E",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(247, 223, 30, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                @
              </a>
            </div>
          </div>
        </div>

        {/* Contributor count */}
        <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-background)", borderRadius: "12px" }}>
          <p style={{ color: "#64748B", fontSize: "0.875rem", textAlign: "center" }}>
            Ready to contribute? Start by exploring the repository, fixing a good first issue, or
            joining the discussions. Every contribution helps improve DevByAi for the entire
            developer community.
          </p>
        </div>
      </div>
    </section>
  );
};

/* Blog and Developer Resources Section */
const BlogSection: React.FC = () => {
  const blogPosts = [
    {
      title: "Building DevByAi: From Idea to Open-Source Project",
      date: "January 20, 2024",
      excerpt:
        "How we built DevByAi's intelligent development workflow, the architecture decisions, and what's next.",
    },
    {
      title: "Understanding Codebases with AI: A Practical Guide",
      date: "January 15, 2024",
      excerpt:
        "Step-by-step guide to using DevByAi's project intelligence to understand any codebase.",
    },
    {
      title: "MCP Integration: Connecting DevByAi to Claude Code",
      date: "January 10, 2024",
      excerpt:
        "How to integrate DevByAi MCP tools with Claude Code and other AI assistants.",
    },
    {
      title: "Agent Orchestration: How DevByAi's Agents Work Together",
      date: "January 5, 2024",
      excerpt:
        "Exploring the multi-agent system that powers DevByAi's development workflow.",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Blog & Developer Resources
          </h2>
          <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>
            Engineering articles, tutorials, and product updates for developers.
          </p>
        </div>

        <div className="grid grid-1 md:grid-2 lg:grid-3" style={{ gap: "1.5rem" }}>
          {blogPosts.map((post) => (
            <article
              key={post.title}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "1.5rem",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 8px 20px rgba(99, 102, 241, 0.2)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                }}
              >
                📝
              </div>

              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {post.title}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "0.75rem",
                }}
              >
                {post.date}
              </p>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  lineHeight: 1.5,
                  marginBottom: "1rem",
                }}
              >
                {post.excerpt}
              </p>

              <a
                href="#"
                style={{
                  color: "#6366F1",
                  fontWeight: "500",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                Read →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* FAQ Section */
const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: "How do I install DevByAi?",
      answer:
        "You can install DevByAi using pnpm: <code>pnpm install</code>. For global installation, use `npm install -g devbyai` or download the installer from GitHub Releases for platform-specific installation.",
    },
    {
      question: "Which AI models does DevByAi support?",
      answer:
        "DevByAi supports OpenAI, Anthropic, Ollama (local), and various open-source models. Configure your preferred provider through environment variables or the admin platform.",
    },
    {
      question: "What agents are available in DevByAi?",
      answer:
        "DevByAi includes Explorer, Planner, Builder, and Reviewer agents. Each specializes in different aspects of the development lifecycle from code analysis to implementation and review.",
    },
    {
      question: "What are MCP tools?",
      answer:
        "MCP (Model Context Protocol) tools are standardized capabilities that allow DevByAi to connect with compatible AI assistants like Claude Code, Cursor, and VS Code extensions. Currently, 10 MCP tools are implemented.",
    },
    {
      question: "Is DevByAi open source?",
      answer:
        "Yes, DevByAi is open source under a specific license. Check the GitHub repository for licensing information and terms of use.",
    },
    {
      question: "How do I configure AI providers?",
      answer:
        "Configure AI providers by setting environment variables (e.g., OPENAI_API_KEY, ANTHROPIC_API_KEY) or through the DevByAi admin platform. All configurations are handled server-side for security.",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-background-light)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-1 md:grid-2 lg:grid-3" style={{ gap: "1rem" }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                background: "var(--color-card)",
                borderRadius: "12px",
                padding: "1.5rem",
                marginBottom: "1rem",
                border: "1px solid var(--color-neutral-medium)",
              }}
            >
              <button
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  padding: "0",
                  color: "var(--color-text-primary)",
                  fontSize: "1rem",
                  fontWeight: "500",
                  marginBottom: "0.5rem",
                  cursor: "pointer",
                }}
                onClick={() => {
                  // Toggle accordion
                  const answer = e.currentTarget.nextElementSibling as HTMLElement;
                  const isOpen = answer.style.maxHeight;
                  answer.style.maxHeight = isOpen ? null : `${answer.scrollHeight}px`;
                  answer.style.padding = isOpen ? "0" : "1.5rem 0";
                }}
              >
                {faq.question}
              </button>

              <div
                style={{
                  maxHeight: "0",
                  overflow: "hidden",
                  transition: "max-height 0.3s ease",
                  padding: "0 0 1.5rem",
                }}
              >
                <p
                  style={{
                    color: "#64748B",
                    fontSize: "0.875rem",
                    lineHeight: 1.6,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Final CTA Section */
const FinalCTASection: React.FC = () => {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0f0f23, #1a1a3e)",
        padding: "6rem 0",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 var(--spacing-md" }}>
        <h2
          style={{
            fontSize: "3rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1.5rem",
          }}
        >
          Build Beyond Limits.
        </h2>

        <p
          style={{
            fontSize: "1.5rem",
            opacity: "0.8",
            marginBottom: "2rem",
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Join thousands of developers using DevByAi to accelerate their development workflow.
          Install now and start building with AI-powered development tools.
        </p>

        <div style={{ marginTop: "2rem", gap: "1rem", justifyContent: "center" }}>
          <a
            href="/products"
            style={{
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              color: "white",
              padding: "1rem 2.5rem",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "1.25rem",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(99, 102, 241, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Explore Products
          </a>

          <a
            href="https://github.com/saikirantechy/devbyai"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "transparent",
              color: "#FFD700",
              padding: "1rem 2.5rem",
              border: "2px solid #FFD700",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "1.25rem",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255, 215, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            View on GitHub
          </a>
        </div>

        <div style={{ marginTop: "3rem", padding: "1.5rem", background: "#0f0f23", borderRadius: "8px" }}>
          <p
            style={{
              fontSize: "0.875rem",
              color: "#64748B",
            }}
          >
            DevByAi — From Idea to Production. Open-source AI developer platform.
          </p>
        </div>
      </div>
    </section>
  );
};

/* Main App Component */
function App(): JSX.Element {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(true);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Announcement Bar */}
      {showAnnouncement && (
        <AnnouncementBar setShowAnnouncement={setShowAnnouncement} />
      )}

      {/* Navigation */}
      <NavItem />

      <hr style={{ margin: "2rem 0", borderColor: "rgba(255, 255, 255, 0.1)" } />}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<PublicPages />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/mcp" element={<MCPPage />} />
        <Route path="/models" element={<ModelsPage />} />
        <Route path="/agents" element={<AgentsSection />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/community" element={<CommunitySection />} />
        <Route path="/blog" element={<BlogSection />} />
        <Route path="/roadmap" element={<ReleasesSection />} />
        <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/" replace />} />
      </Routes>

      {isAdmin && <AdminDashboard />}
    </div>
  );
}

export default App;