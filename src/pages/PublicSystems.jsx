import { useState } from "react";
import { useSystems } from "../context/SystemContext";
import { useFeatures } from "../context/FeatureContext";
import { FiSearch } from "react-icons/fi";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import * as FaIcons from "react-icons/fa";

import "../styles/public.css";

export default function PublicSystems() {
  const { systems } = useSystems();
  const { features } = useFeatures();

  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const filteredSystems = systems.filter((sys) =>
    sys.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="systems-page">
      {/* HERO */}
      <section className="systems-hero">
        <div className="hero-blur hero-blur-1"></div>
        <div className="hero-blur hero-blur-2"></div>

        <div className="systems-hero-content">
          <div className="hero-badge">READYMIX BUSINESS SOLUTION</div>

          <h1 className="systems-title">
            Jelajahi <span>Sistem</span>
          </h1>

          <p className="systems-subtitle">
            Platform dokumentasi dan akses seluruh sistem internal perusahaan
            dalam satu dashboard modern dan terintegrasi.
          </p>

          <div className="systems-search">
            <div className="systems-search-input">
              <FiSearch className="search-icon" />

              <input
                type="text"
                placeholder="Cari sistem atau pengguna..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button className="systems-search-btn">
              <HiAdjustmentsHorizontal />
              Cari
            </button>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="link-back">
        <a href="/">Home</a>
        <span>/</span>
        <a href="/systems">Panduan Sistem</a>
      </div>

      {/* GRID */}
      <div className="systems-grid">
        {filteredSystems.map((sys) => {
          const systemFeatures = features.filter(
            (f) => Number(f.systemId) === Number(sys.id)
          );

          return (
            <div
              key={sys.id}
              className="system-card"
              onClick={() => navigate(`/systems/${sys.id}`)}
            >
              {/* TOP */}
              <div className="card-top">
                <div
                  className="system-icon"
                  style={{
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {(() => {
                    if (sys.logo && FaIcons[sys.logo]) {
                      const IconComp = FaIcons[sys.logo];

                      return (
                        <IconComp
                          style={{
                            fontSize: "2rem",
                            color: "#2563eb",
                          }}
                        />
                      );
                    } else if (sys.logo) {
                      return (
                        <img
                          src={sys.logo}
                          alt={sys.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      );
                    } else {
                      return (
                        <span
                          style={{
                            fontSize: "2rem",
                            fontWeight: "bold",
                            color: "#2563eb",
                          }}
                        >
                          {sys.name.charAt(0)}
                        </span>
                      );
                    }
                  })()}
                </div>

                <div className="system-status">Active</div>
              </div>

              {/* CONTENT */}
              <h3>{sys.name}</h3>

              <p>{sys.description}</p>

              {/* FOOTER */}
              <div className="system-footer">
                <span className="guide">{systemFeatures.length} fitur</span>

                <button className="open-system-btn">Buka</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

//tes
