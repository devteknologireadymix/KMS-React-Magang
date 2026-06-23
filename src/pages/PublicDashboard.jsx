import React, { useState } from "react";
import "../styles/public.css";
import "../styles/modern-beautify.css";
import { useSystems } from "../context/SystemContext";
import { useFeatures } from "../context/FeatureContext";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
  FaArrowRight,
  FaPlus,
  FaMinus,
  FaUserAlt,
  FaFileAlt,
  FaChevronRight,
  FaSearch,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import * as FaIcons from "react-icons/fa";

export default function PublicDashboard() {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { systems } = useSystems();
  const { features } = useFeatures();
  const popularSystems = systems.slice(0, 6);

  const highlightData = [
    {
      title: "System Update v2.5",
      desc: "Peluncuran fitur analitik prediktif baru untuk membantu manajemen data lebih akurat.",
      img: "../assets/highlight/1.png",
    },
    {
      title: "Knowledge Sharing Event",
      desc: "Laporan kegiatan internal sharing session antar departemen untuk kolaborasi yang lebih baik.",
      img: "../assets/highlight/2.png",
    },
    {
      title: "Digital Transformation",
      desc: "Studi kasus bagaimana Readymix beralih ke sistem digital 100% dalam satu tahun.",
      img: "../assets/highlight/3.png",
    },
    {
      title: "Women in Tech 2025",
      desc: "Mengenal para pemimpin teknologi wanita yang mendorong inovasi di Readymix.",
      img: "../assets/highlight/4.png",
    },
  ];

  return (
    <div className="public-wrapper">
      {/* ================= HERO SECTION (PROFESSIONAL THEME) ================= */}
      <section className="kms-hero">
        <div className="kms-hero-container">
          {/* Sisi Kiri: Teks Headline Premium, Search Bar, & Popular Tags */}
          <div className="kms-hero-left">
            <h2 className="kms-title-sub">Pusat Dokumentasi Sistem</h2>
            <h1 className="kms-title-main">Cepat, Akurat, Terpusat.</h1>

            <p className="kms-desc">
              Temukan informasi, panduan, dan referensi teknis untuk mendukung
              pekerjaan Anda. Semua dokumentasi tersedia untuk seluruh karyawan.
            </p>

            {/* Kotak Pencarian Modern */}
            <div className="kms-search-bar-wrapper">
              <div className="kms-search-input-group">
                <FaSearch className="kms-search-inside-icon" />
                <input
                  type="text"
                  placeholder="Cari dokumentasi, kategori, atau topik..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="kms-search-submit-btn">Cari</button>
            </div>

            {/* Popular Tags */}
            <div className="kms-popular-tags">
              <span className="tag-label">Popular pencarian:</span>
              <span
                className="tag-item"
                onClick={() => setSearchQuery("Onboarding")}
              >
                Onboarding
              </span>
              <span
                className="tag-item"
                onClick={() => setSearchQuery("Reimbursement")}
              >
                Reimbursement
              </span>
              <span
                className="tag-item"
                onClick={() => setSearchQuery("IT Security")}
              >
                IT Security
              </span>
              <span
                className="tag-item"
                onClick={() => setSearchQuery("Kebijakan")}
              >
                Kebijakan
              </span>
            </div>
          </div>

          {/* Sisi Kanan: Ilustrasi Dashboard Deep Blue */}
          <div className="kms-hero-right-visual">
            <div className="visual-bg-glow"></div>
            <div className="main-window-card">
              <div className="window-dots">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>

              <div className="window-sidebar-mock"></div>
              <div className="window-search-mock"></div>

              <div className="center-folder-icon">
                <div className="folder-back"></div>
                <div className="folder-paper"></div>
                <div className="folder-front"></div>
              </div>

              <div className="floating-ui-card card-chart">
                <div className="bar-mock"></div>
                <div className="bar-mock tall"></div>
                <div className="bar-mock"></div>
              </div>

              <div className="floating-ui-card card-doc">
                <FaFileAlt className="mock-doc-icon" />
              </div>

              <div className="floating-ui-card card-pie">
                <div className="pie-mock"></div>
              </div>

              <div className="floating-ui-card card-text-bubble">
                <div className="line-mock long"></div>
                <div className="line-mock short"></div>
                <div className="check-mock">✓</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= POPULAR SYSTEMS ================= */}
      <section className="popular-systems-section">
        <div className="popular-systems-container">
          <div className="popular-header">
            <h2 className="popular-title">Sistem populer</h2>
            <span className="popular-badge">sering diakses</span>
          </div>

          <div className="popular-grid">
            {popularSystems.map((sys) => {
              const systemFeatures = features.filter(
                (f) => Number(f.systemId) === Number(sys.id)
              );

              return (
                <div
                  key={sys.id}
                  className="popular-card"
                  onClick={() => navigate(`/systems/${sys.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="popular-icon-wrapper">
                    {(() => {
                      if (sys.logo && FaIcons[sys.logo]) {
                        const IconComp = FaIcons[sys.logo];
                        return <IconComp size={24} color="#3b82f6" />;
                      } else if (sys.logo && sys.logo.startsWith("http")) {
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
                              fontSize: "1.2rem",
                              fontWeight: "bold",
                              color: "#3b82f6",
                            }}
                          >
                            {sys.name.charAt(0)}
                          </span>
                        );
                      }
                    })()}
                  </div>

                  <div className="popular-body">
                    <h3 className="popular-card-title">{sys.name}</h3>
                    <div className="popular-category">
                      <FaUserAlt className="icon-small" />{" "}
                      {sys.description && sys.description.length > 20
                        ? sys.description.substring(0, 20) + "..."
                        : sys.description || "System"}
                    </div>
                  </div>

                  <div className="popular-footer">
                    <div className="popular-article-count">
                      <FaFileAlt className="icon-small" />{" "}
                      {systemFeatures.length} fitur
                    </div>
                    <FaChevronRight className="icon-arrow" />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="public-about-buttons">
            <button
              className="public-about-btn primary"
              onClick={() => navigate("/panduan-sistem")}
            >
              Jelajahi Sistem <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="petronas-highlights-section">
        <div className="petronas-highlights-container">
          <div className="petronas-highlights-header">
            <h2 className="petronas-highlights-title">Insights & Updates</h2>
            <p className="petronas-highlights-subtitle">
              Tetap terhubung dengan perkembangan terbaru teknologi Readymix.
            </p>
          </div>

          <div className="petronas-highlights-layout">
            <div className="petronas-highlights-image-card">
              <img
                src={highlightData[activeHighlight].img}
                alt={highlightData[activeHighlight].title}
                className="highlight-img-active"
              />
              <div className="highlight-overlay-text">
                {highlightData[activeHighlight].title}
              </div>
            </div>

            <div className="petronas-highlights-right">
              {highlightData.map((item, index) => {
                const isActive = index === activeHighlight;

                return (
                  <div key={index} className="petronas-highlight-item">
                    <div
                      className="petronas-highlight-header-row"
                      onClick={() => setActiveHighlight(index)}
                    >
                      <h4
                        className={`petronas-highlight-title ${
                          isActive ? "active" : ""
                        }`}
                      >
                        {item.title}
                      </h4>
                      <button className="petronas-highlight-toggle">
                        {isActive ? <FaMinus /> : <FaPlus />}
                      </button>
                    </div>

                    {isActive && (
                      <div className="petronas-highlight-body">
                        <p className="petronas-highlight-desc">{item.desc}</p>
                      </div>
                    )}
                    <div className="petronas-highlight-line"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="public-footer-modern">
        <div className="footer-top-info">
          <div className="footer-brand">
            <h3>Readymix Business Solution</h3>
            <p>
              Empowering businesses through intelligent knowledge management.
            </p>
          </div>
          <div className="footer-contact">
            <p>
              <b>Address:</b> Perum Bukit Asri 2 Blok S No. 8 Rt 11 Rw 09 Kel.
              Lerep Ungaran Barat
            </p>
            <p>
              <b>Email:</b> teknologireadymix@gmail.com
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © Copyright PT Teknologi Readymix Indonesia 2026. All Right
            Reserved.
          </p>
          <div className="footer-social">
            <a href="#" className="footer-social-icon">
              <FaFacebookF />
            </a>
            <a href="#" className="footer-social-icon">
              <FaXTwitter />
            </a>
            <a href="#" className="footer-social-icon">
              <FaInstagram />
            </a>
            <a href="#" className="footer-social-icon">
              <FaLinkedinIn />
            </a>
            <a href="#" className="footer-social-icon">
              <FaTiktok />
            </a>
            <a href="#" className="footer-social-icon">
              <FaYoutube />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
