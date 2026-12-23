import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Float, Html, Text } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import ToggleFocusButton from "../utils/ToggleFocusButton.jsx";
import { assetPath } from "../utils/assetPath.js";

const EXPERIENCE_GROUPS = [
  {
    id: "work",
    heading: "WORK & INTERNSHIPS",
    items: [
      {
        id: "csir-npl",
        title: "Full Stack Web Developer Intern",
        org: "CSIR-NPL",
        period: "6 Jul 2026 – 3 Sep 2026",
        summary: 'Project: "Enhancement of an IoT Sensor Data Management System".',
      },
      {
        id: "civora-nexus",
        title: "Full Stack Web Developer",
        org: "Civora Nexus",
        period: "Jul 2025 – Aug 2025",
        summary: "Full stack web development across frontend and backend features.",
      },
      {
        id: "placify",
        title: "Web Development Executive",
        org: "Placify Technologies",
        period: "Oct 2024 – Dec 2024",
        summary: "Built and maintained web experiences as Web Development Executive.",
      },
      {
        id: "evepaper",
        title: "Research and Promotions Intern",
        org: "EvePaper",
        period: "Internship",
        summary: "Conducted research and wrote published articles.",
        link: {
          label: "Read my article",
          href: "https://eveconsultancy.in/cross-border-data-transfers-legal-compliance/",
        },
      },
    ],
  },
  {
    id: "open-source",
    heading: "OPEN SOURCE",
    items: [
      {
        id: "oss-contributor",
        title: "Open Source Contributor",
        org: "SSoC, GSSoC, DSCWoC & SWOC",
        period: "Multiple Programs",
        summary: "Contributed code and pull requests across SSoC, GSSoC, DSCWoC, and SWOC.",
      },
    ],
  },
  {
    id: "organising",
    heading: "ORGANISING",
    items: [
      {
        id: "codex-3",
        title: "Co-Organizer, BugBaar Global Team",
        org: "Codex 3.0 Hackathon",
        period: "11 – 13 Oct 2026",
        summary: "Co-organized Codex 3.0 hackathon operations with the BugBaar Global team.",
      },
      {
        id: "aws-scd",
        title: "Event Coordinator & Core Team Member",
        org: "AWS Student Community Day",
        period: "11 Sep 2026",
        summary: "Coordinated event execution and core community logistics.",
      },
      {
        id: "hackground-2k25",
        title: "Core Crew Member (Media Core Division)",
        org: "HackGround India 2k25",
        period: "Jul 2025 – Aug 2025",
        summary:
          "Created high-impact social media content, scripted reels, built community traction, drove narrative strategy, and aligned with design teams for visual storytelling.",
      },
    ],
  },
  {
    id: "programs",
    heading: "PROGRAMS",
    subheading: "apprentice / mentee / scholar",
    items: [
      {
        id: "codess-cafe",
        title: "Apprentice",
        org: "Codess.Cafe",
        period: "Oct 2024 – Dec 2026",
        summary: "Apprenticeship program member at Codess.Cafe.",
      },
      {
        id: "techneeds",
        title: "Apprentice",
        org: "TechNeeds IGDTUW",
        period: "Jun 2025 – Sep 2025",
        summary: "Apprentice cohort participant at TechNeeds IGDTUW.",
      },
      {
        id: "cwb",
        title: "Mentee",
        org: "Code; Without Barriers",
        period: "Mar 2025 – Jul 2025",
        summary: "Mentee in the Code; Without Barriers program.",
      },
      {
        id: "infosys-pragati",
        title: 'Apprenticeship, Cohort 4.0 "Pragati: Path to Future"',
        org: "Infosys",
        period: "Feb 2025 – May 2025",
        summary: "Completed Infosys Pragati: Path to Future Cohort 4.0 apprenticeship.",
      },
      {
        id: "shefi",
        title: "Scholar (2 times)",
        org: "SheFi",
        period: "2× Scholar",
        summary: "Selected twice as a SheFi Scholar.",
      },
    ],
  },
  {
    id: "communities",
    heading: "COMMUNITIES",
    items: [
      {
        id: "wtm",
        title: "Member",
        org: "Women Techmakers",
        period: "Dec 2024 – present",
        summary: "Active community member at Women Techmakers.",
      },
      {
        id: "tec-google",
        title: "Member",
        org: "Tech Equity Collective by Google",
        period: "Dec 2024 – Oct 2026",
        summary: "Community member at Tech Equity Collective by Google.",
      },
    ],
  },
];

const EDUCATION_ITEMS = [
  {
    id: "btech-ku",
    title: "B.Tech in Computer Science Engineering",
    org: "Kurukshetra University",
    period: "2024 – 2028",
    detail: "Undergraduate Computer Science Engineering degree.",
  },
  {
    id: "hbs-aspire",
    title: "Aspire Leader Program",
    org: "Harvard Business School",
    period: "Aug 2025 – Oct 2025",
    detail: "Leadership development program by Harvard Business School.",
  },
  {
    id: "class-12",
    title: "Class 12",
    org: "Government Senior Secondary School, Beholi",
    period: "Mar 2023 – Mar 2024",
    detail: "Score: 85.8%",
  },
  {
    id: "class-10",
    title: "Class 10",
    org: "Maharana Pratap Public School, Kurukshetra",
    period: "Apr 2021 – Mar 2022",
    detail: "Score: 96%",
  },
];

const ACHIEVEMENTS = [
  {
    id: "sih-2026",
    badge: "Finalist · 2026",
    title: "College Finalist, Smart India Hackathon (SIH) 2026",
    tier: "gold",
  },
  {
    id: "sih-2025",
    badge: "Finalist · 2025",
    title: "College Finalist, Smart India Hackathon (SIH) 2025",
    tier: "gold",
  },
  {
    id: "algouniversity",
    badge: "Top 8% Nationwide",
    title:
      "Qualified Stage 1 of AlgoUniversity Tech Fellowship, ranking in the top 8% nationwide",
    tier: "sky",
  },
  {
    id: "writers-launchpad",
    badge: "Qualified",
    title: "Application qualified in Writer's Launchpad",
    tier: "sky",
  },
  {
    id: "buildwithindia",
    badge: "Top 20%",
    title: "Selected in the top 20% in BuildwithIndia Hackathon",
    tier: "gold",
  },
];

const SKILL_GROUPS = [
  {
    id: "languages",
    heading: "Languages",
    items: ["C++", "JavaScript", "Solidity", "HTML", "CSS"],
  },
  {
    id: "frameworks",
    heading: "Frameworks/Libraries",
    items: ["React.js", "Node.js", "Express"],
  },
  {
    id: "databases",
    heading: "Databases",
    items: ["SQL", "MongoDB"],
  },
  {
    id: "tools",
    heading: "Tools",
    items: ["VS Code", "Git", "GitHub"],
  },
];

const EXPERIENCE_TABS = [
  { id: "timeline", label: "Experience" },
  { id: "education", label: "Education & Achievements" },
  { id: "skills", label: "Skills" },
];

/**
 * Contains the Experience 3D vertical timeline scene.
 * @param {Object} props
 * @param {boolean} [props.startHidden=false]
 * @param {Function} [props.onReady]
 * @param {React.Ref} ref
 * @returns {JSX.Element}
 */
const ExperienceScene = forwardRef(
  ({ startHidden = false, isActive = true, onReady }, ref) => {
  const scene = useRef();
  const [isAnimating, setIsAnimating] = useState(false);
  const { camera, size } = useThree();

  const [activeTab, setActiveTab] = useState("timeline");
  const [activeGroupId, setActiveGroupId] = useState("work");
  const [pinnedIds, setPinnedIds] = useState(() => new Set());
  const [hoveredId, setHoveredId] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [initialCameraPos] = useState(() => camera.position.clone());
  const [initialCameraRot] = useState(() => camera.rotation.clone());
  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return true;
  });

  const scrollContainerRef = useRef(null);
  const trinketARef = useRef();
  const trinketBRef = useRef();
  const nodeRefs = useRef([]);

  useFrame((state) => {
    if (!animationsEnabled || !isActive) return;
    const t = state.clock.getElapsedTime();
    if (trinketARef.current) {
      trinketARef.current.rotation.x = t * 0.7;
      trinketARef.current.rotation.y = t * 0.9;
    }
    if (trinketBRef.current) {
      trinketBRef.current.rotation.y = -t * 0.8;
      trinketBRef.current.rotation.z = t * 0.5;
    }
    nodeRefs.current.forEach((nodeMesh, idx) => {
      if (!nodeMesh) return;
      const isSelectedGroup = EXPERIENCE_GROUPS[idx]?.id === activeGroupId;
      const pulse = isSelectedGroup ? 1.28 + Math.sin(t * 4) * 0.12 : 1;
      nodeMesh.scale.setScalar(pulse);
    });
  });

  useImperativeHandle(ref, () => ({
    scale: scene.current.scale,
    toggleAnimateOut: () =>
      toggleAnimation(scene, camera, isAnimating, setIsAnimating),
    toggleOut: () => ToggleNoAnimation(scene, isAnimating, setIsAnimating),
  }));

  useEffect(() => {
    if (typeof onReady === "function") {
      onReady();
    }
  }, []);

  const jumpToGroup = (groupId) => {
    setActiveTab("timeline");
    setActiveGroupId(groupId);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`group-${groupId}`);
      if (target) {
        target.scrollIntoView({
          behavior: animationsEnabled ? "smooth" : "auto",
          block: "start",
        });
      }
    });
  };

  const toggleTimelineZoom = () => {
    const nextZoom = !isZoomed;
    setIsZoomed(nextZoom);
    const targetPos = nextZoom
      ? { x: -0.9, y: 0.35, z: 2.3 }
      : { x: initialCameraPos.x, y: initialCameraPos.y, z: initialCameraPos.z };
    const targetRot = nextZoom
      ? { x: -0.04, y: -0.25, z: 0 }
      : { x: initialCameraRot.x, y: initialCameraRot.y, z: initialCameraRot.z };

    gsap.to(camera.position, {
      duration: 0.9,
      ...targetPos,
      ease: "power2.inOut",
      onUpdate: () => camera.updateProjectionMatrix(),
    });
    gsap.to(camera.rotation, {
      duration: 0.9,
      ...targetRot,
      ease: "power2.inOut",
      onUpdate: () => camera.updateProjectionMatrix(),
    });
  };

  const toggleCard = (id) => {
    setPinnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setHoveredId((cur) => (cur === id ? null : cur));
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleTabKeyDown = (e, currentIndex) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const nextTab =
      EXPERIENCE_TABS[
        (currentIndex + delta + EXPERIENCE_TABS.length) % EXPERIENCE_TABS.length
      ];
    setActiveTab(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  };

  const isCompact = size.width < 768;
  const distanceFactor = isCompact ? 1.24 : 1.58;

  const content = (
    <group>
      {/* 3D Scene Title (clean weight-500 font without contour artifacts) */}
      <Text
        font={assetPath("fonts/anek-bangla-v5-latin-500.woff")}
        fontSize={0.34}
        position={[-1.95, 1.72, 0.05]}
        rotation={[0, 0.06, 0]}
        color="#87ceeb"
        anchorX="left"
      >
        Experience
      </Text>

      {/* 3D Focus / Zoom Crystal */}
      <ToggleFocusButton
        page="experience"
        focus={isZoomed}
        onFocusChange={setIsZoomed}
        position={[1.75, 1.68, 0.15]}
        scale={0.75}
      />

      {/* Playful floating 3D geometric accents */}
      <mesh
        ref={trinketARef}
        position={[-2.45, 1.48, 0.2]}
        onClick={() => jumpToGroup("work")}
      >
        <octahedronGeometry args={[0.14, 0]} />
        <meshNormalMaterial />
      </mesh>
      <mesh
        ref={trinketBRef}
        position={[2.45, -1.15, 0.25]}
        onClick={() => setActiveTab((t) => (t === "skills" ? "timeline" : "skills"))}
      >
        <torusKnotGeometry args={[0.11, 0.036, 48, 12]} />
        <meshNormalMaterial />
      </mesh>

      {/* Interactive 3D Vertical Timeline Spine & Clickable Group Nodes */}
      <group position={[-2.38, 0.02, -0.05]}>
        <mesh>
          <cylinderGeometry args={[0.018, 0.018, 2.75, 12]} />
          <meshStandardMaterial
            color="#87ceeb"
            emissive="#1e40af"
            emissiveIntensity={0.45}
            roughness={0.3}
            metalness={0.4}
          />
        </mesh>
        {[1.1, 0.55, 0, -0.55, -1.1].map((y, idx) => {
          const group = EXPERIENCE_GROUPS[idx];
          const isSelected = group?.id === activeGroupId;
          return (
            <mesh
              key={group?.id || idx}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              position={[0, y, 0]}
              onClick={() => group && jumpToGroup(group.id)}
              onPointerEnter={() => group && setActiveGroupId(group.id)}
            >
              <sphereGeometry args={[0.058, 18, 18]} />
              <meshStandardMaterial
                color={isSelected ? "#fde68a" : "#87ceeb"}
                emissive={isSelected ? "#f59e0b" : "#38bdf8"}
                emissiveIntensity={isSelected ? 0.85 : 0.5}
                roughness={0.25}
                metalness={0.35}
              />
            </mesh>
          );
        })}
      </group>

      {/* Interactive 3D-transformed Vertical Timeline Panel */}
      <Html
        transform
        distanceFactor={distanceFactor}
        position={[0.04, -0.04, 0]}
        wrapperClass="experience-html-wrapper"
      >
        <section
          className={`experience-board ${
            animationsEnabled ? "experience-board--animated" : "experience-board--static"
          }`}
          aria-label="Experience Timeline"
          aria-hidden={!isActive}
          style={{
            visibility: isActive ? "visible" : "hidden",
            pointerEvents: isActive ? "auto" : "none",
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <header className="experience-board-header">
            <div>
              <h1 className="experience-board-title">
                {activeTab === "timeline"
                  ? "Experience Timeline"
                  : activeTab === "education"
                  ? "Education & Achievements"
                  : "Skills"}
              </h1>
              <p className="experience-board-hint">
                {activeTab === "timeline"
                  ? "Click or hover any card, or tap the 3D orbs to jump"
                  : activeTab === "education"
                  ? "Academic background and competitive milestones"
                  : "Core languages, frameworks, databases, and tools"}
              </p>
            </div>
            <div className="experience-header-controls">
              <div
                className="experience-tabs"
                role="tablist"
                aria-label="Experience sections"
              >
                {EXPERIENCE_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls={`panel-${tab.id}`}
                    className={`experience-tab ${
                      activeTab === tab.id ? "experience-tab--active" : ""
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="experience-motion-toggle"
                aria-pressed={isZoomed}
                onClick={toggleTimelineZoom}
              >
                {isZoomed ? "Zoom Out" : "Zoom In"}
              </button>
              <button
                type="button"
                className="experience-motion-toggle"
                aria-pressed={animationsEnabled}
                onClick={() => setAnimationsEnabled((prev) => !prev)}
              >
                Motion: {animationsEnabled ? "On" : "Reduced"}
              </button>
            </div>
          </header>

          {activeTab === "timeline" && (
            <nav className="experience-quick-jump" aria-label="Jump to timeline section">
              {EXPERIENCE_GROUPS.map((group) => (
                <button
                  key={`jump-${group.id}`}
                  type="button"
                  className={`experience-jump-pill ${
                    activeGroupId === group.id ? "experience-jump-pill--active" : ""
                  }`}
                  onClick={() => jumpToGroup(group.id)}
                >
                  {group.heading}
                </button>
              ))}
            </nav>
          )}

          {activeTab === "timeline" ? (
            <div
              ref={scrollContainerRef}
              id="panel-timeline"
              role="tabpanel"
              aria-labelledby="tab-timeline"
              className="experience-scroll"
            >
              {EXPERIENCE_GROUPS.map((group) => (
                <section
                  key={group.id}
                  className="timeline-group"
                  aria-labelledby={`group-${group.id}`}
                >
                  <div className="timeline-group-header">
                    <h2 id={`group-${group.id}`} className="timeline-group-title">
                      {group.heading}
                    </h2>
                    {group.subheading && (
                      <span className="timeline-group-sub">
                        {group.subheading}
                      </span>
                    )}
                  </div>

                  <ol className="timeline-list">
                    {group.items.map((item) => {
                      const isPinned = pinnedIds.has(item.id);
                      const isExpanded = isPinned || hoveredId === item.id;

                      return (
                        <li key={item.id} className="timeline-item">
                          <span className="timeline-dot" aria-hidden="true" />
                          <div
                            className={`timeline-card ${
                              isExpanded ? "timeline-card--expanded" : ""
                            }`}
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() =>
                              setHoveredId((cur) =>
                                cur === item.id ? null : cur
                              )
                            }
                          >
                            <button
                              type="button"
                              className="timeline-card-trigger"
                              aria-expanded={isExpanded}
                              aria-controls={`details-${item.id}`}
                              onClick={() => toggleCard(item.id)}
                            >
                              <div className="timeline-card-top">
                                <span className="timeline-card-role">
                                  {item.title}
                                </span>
                                <span className="timeline-card-period">
                                  {item.period}
                                </span>
                              </div>
                              <div className="timeline-card-meta">
                                <span className="timeline-card-org">
                                  {item.org}
                                </span>
                                <span
                                  className="timeline-card-chevron"
                                  aria-hidden="true"
                                >
                                  {isExpanded ? "−" : "+"}
                                </span>
                              </div>
                            </button>

                            <div
                              id={`details-${item.id}`}
                              className="timeline-card-details"
                              hidden={!isExpanded}
                            >
                              <p className="timeline-card-summary">
                                {item.summary}
                              </p>
                              {item.link && (
                                <a
                                  className="timeline-card-link"
                                  href={item.link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Read my EvePaper article on cross-border data transfers (opens in a new tab)"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {item.link.label} ↗
                                </a>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ))}
            </div>
          ) : activeTab === "education" ? (
            <div
              id="panel-education"
              role="tabpanel"
              aria-labelledby="tab-education"
              className="experience-scroll"
            >
              <section className="timeline-group" aria-labelledby="group-education">
                <div className="timeline-group-header">
                  <h2 id="group-education" className="timeline-group-title">
                    EDUCATION
                  </h2>
                </div>
                <ol className="timeline-list">
                  {EDUCATION_ITEMS.map((edu) => (
                    <li key={edu.id} className="timeline-item">
                      <span className="timeline-dot" aria-hidden="true" />
                      <div className="timeline-card timeline-card--static">
                        <div className="timeline-card-static-body">
                          <div className="timeline-card-top">
                            <span className="timeline-card-role">
                              {edu.title}
                            </span>
                            <span className="timeline-card-period">
                              {edu.period}
                            </span>
                          </div>
                          <div className="timeline-card-meta">
                            <span className="timeline-card-org">{edu.org}</span>
                            <span className="timeline-card-detail-pill">
                              {edu.detail}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section
                className="timeline-group"
                aria-labelledby="group-achievements"
              >
                <div className="timeline-group-header">
                  <h2 id="group-achievements" className="timeline-group-title">
                    ACHIEVEMENTS
                  </h2>
                </div>
                <ul className="medal-grid">
                  {ACHIEVEMENTS.map((ach) => (
                    <li
                      key={ach.id}
                      className={`medal-card medal-card--${ach.tier}`}
                    >
                      <span className="medal-emblem" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="9" r="6" />
                          <path d="M8.5 14.2 7 22l5-2.6L17 22l-1.5-7.8" />
                        </svg>
                      </span>
                      <div className="medal-body">
                        <span className="medal-badge">{ach.badge}</span>
                        <p className="medal-title">{ach.title}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div
              id="panel-skills"
              role="tabpanel"
              aria-labelledby="tab-skills"
              className="experience-scroll"
            >
              <div className="skills-shelf-grid">
                {SKILL_GROUPS.map((group) => (
                  <section
                    key={group.id}
                    className="skills-shelf"
                    aria-labelledby={`skills-${group.id}`}
                  >
                    <h2 id={`skills-${group.id}`} className="skills-shelf-title">
                      {group.heading}
                    </h2>
                    <ul className="skills-tag-list">
                      {group.items.map((skill) => (
                        <li key={skill} className="skill-tag-3d">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          )}
        </section>
      </Html>
    </group>
  );

  return (
    <group
      ref={scene}
      scale={startHidden ? 0 : 1}
      visible={!startHidden}
      position={[-0.25, 0.05, -0.15]}
      rotation={[-0.05, -0.25, 0]}
    >
      {animationsEnabled ? (
        <Float rotationIntensity={0.18} floatIntensity={0.12} speed={1.4}>
          {content}
        </Float>
      ) : (
        content
      )}
    </group>
  );
});

export default ExperienceScene;

/**
 * Toggles the animation in and out for the Experience scene.
 */
function toggleAnimation(scene, camera, isAnimating, setIsAnimating) {
  if (isAnimating || !scene.current) return;

  setIsAnimating(true);
  scene.current.visible = true;

  const animatedIn = scene.current.scale.x === 1;
  const targetScale = animatedIn ? { x: 0, y: 0, z: 0 } : { x: 1, y: 1, z: 1 };

  gsap.to(scene.current.scale, {
    duration: 0.5,
    x: targetScale.x,
    y: targetScale.y,
    z: targetScale.z,
    ease: "power2.inOut",
    onUpdate: () => {
      camera.updateProjectionMatrix();
    },
    onComplete: () => {
      if (targetScale.x === 0 && scene.current) {
        scene.current.visible = false;
      }
      setIsAnimating(false);
    },
  });
}

/**
 * Toggles scene visibility without animation.
 */
function ToggleNoAnimation(scene, isAnimating, setIsAnimating) {
  if (isAnimating || !scene.current) return;

  setIsAnimating(true);
  scene.current.visible = true;

  if (scene.current.scale.x > 0) {
    scene.current.scale.set(0, 0, 0);
    scene.current.visible = false;
  } else {
    scene.current.scale.set(1, 1, 1);
  }

  setIsAnimating(false);
}
