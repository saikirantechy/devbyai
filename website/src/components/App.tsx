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
/* Theme toggle state moved to MainNav */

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

/* Theme toggle state */
const [isDark, setIsDark] = useState<boolean>(true);

/* Check for saved preference or system preference */
useEffect(() => {
  const saved = localStorage.getItem("devbyai-theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (saved) {
    setIsDark(saved === "dark");
  } else {
    setIsDark(systemDark);
  }
}, []);

/* Save preference when toggled */
useEffect(() => {
  localStorage.setItem("devbyai-theme", isDark ? "dark" : "light");
}, [isDark]);

/* Update HTML class for theme */
useEffect(() => {
  if (isDark) {
    document.documentElement.classList.add("dark-mode");
    document.documentElement.classList.remove("light-mode");
  } else {
    document.documentElement.classList.add("light-mode");
    document.documentElement.classList.remove("dark-mode");
  }
}, [isDark]);

/* Premium navigation items - organized with mega menus */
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
            letterSpacing: "0.5em",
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
              href={item.path !== "https://github.com/saikirantechy/devbyai" ? item.path : item.path}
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

/* Helper function to convert hex to rgb */
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 0, 0";
}

/* Hero Section with Interactive Terminal */
const HeroSection: React.FC = () => {
  // ... (rest of the component remains the same)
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
                <div
                  style={{
                    color: "#6366F1",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                    marginRight: "0.5rem",
                  }}
                >
                  ●
                </div>
                <div
                  style={{
                    color: "#E2E8F0",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                  }}
                >
                  DevByAi Intelligence Engine Active
                </div>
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
  // ... (shortened for brevity)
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
            <h3 style={{ marginBottom: "0.5rem", color: "#F8FAFC" }}>WSL</h3>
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
  // ... (shortened - same as before but using CSS vars)
  const products = [
    // ... (same products data)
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
            >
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
                  href="/products"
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
    </section>
  );
};

/* How DevByAi Works Section */
const WorksSection: React.FC = () => {
  // ... (shortened - same structure)
  const workflowSteps = [
    // ... (same workflow steps)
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

/* Animated Development Pipeline Section */
const PipelineSection: React.FC = () => {
  // ... (shortened)
  const pipelineStages = [
    // ... (same pipeline stages)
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
                {stage.icon}
              </div>

              <h3 style={{ marginBottom: "0.5rem", color: "var(--color-text-primary)" }}>
                {stage.title}
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Footer */
const Footer: React.FC = () => {
  return (
    <footer className="footer" style={{
      background: "var(--color-background)",
      padding: "2rem 0",
      marginTop: "4rem",
    }}>
      <div className="container">
        <p style={{ textAlign: "center", color: "#64748B", fontSize: "0.875rem" }}>
          © {new Date().getFullYear()} DevByAi. All rights reserved.
        </p>
        <p style={{ textAlign: "center", marginTop: "1rem", color: "#64748B" }}>
          <a
            href="https://github.com/saikirantechy/devbyai"
            style={{ color: "#6366F1", textDecoration: "none" }}
          >
            GitHub Repository
          </a>
          ·
          <a
            href="/docs"
            style={{ color: "#6366F1", textDecoration: "none" }}
          >
            Documentation
          </a>
        </p>
      </div>
    </footer>
  );
};

/* Root Component */
export default function App() {
  return (
    <BrowserRouter>
      <MainNav />
      <HeroSection />
      <QuickStartSection />
      <ChooseProductSection />
      <WorksSection />
      <PipelineSection />
      <Footer />
    </BrowserRouter>
  );
}