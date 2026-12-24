import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuBriefcase, LuHome, LuLayers, LuMenu, LuSend, LuUser, LuX } from "react-icons/lu";
import Logo from "./Logo";

const NAV_ITEMS = [
	{ id: "intro", label: "Home", Icon: LuHome },
	{ id: "about", label: "About", Icon: LuUser },
	{ id: "experience", label: "Experience", Icon: LuBriefcase },
	{ id: "projects", label: "Projects", Icon: LuLayers },
	{ id: "contact", label: "Contact", Icon: LuSend },
];

const SECTION_LINK = { marketing: "about" };

const Navbar = () => {
	const [active, setActive] = useState("intro");
	const [menuOpen, setMenuOpen] = useState(false);
	const [notchY, setNotchY] = useState(null);
	const [ready, setReady] = useState(false);
	const toggleRef = useRef(null);
	const barRef = useRef(null);
	const linkRefs = useRef({});

	useEffect(() => {
		const sections = [...NAV_ITEMS.map(({ id }) => id), ...Object.keys(SECTION_LINK)]
			.map((id) => document.getElementById(id))
			.filter(Boolean);
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setActive(SECTION_LINK[entry.target.id] || entry.target.id);
					}
				});
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	const measure = useCallback(() => {
		const bar = barRef.current;
		const link = linkRefs.current[active];
		if (!bar || !link) return;
		const target = link.querySelector(".navLinkIcon") || link;
		const barBox = bar.getBoundingClientRect();
		const box = target.getBoundingClientRect();
		if (!box.width) return;
		setNotchY(Math.round(box.top - barBox.top + box.height / 2));
	}, [active]);

	useLayoutEffect(() => {
		measure();
	}, [measure]);

	useEffect(() => {
		window.addEventListener("resize", measure);
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
		return () => window.removeEventListener("resize", measure);
	}, [measure]);

	useEffect(() => {
		if (notchY === null || ready) return undefined;
		const frame = requestAnimationFrame(() => setReady(true));
		return () => cancelAnimationFrame(frame);
	}, [notchY, ready]);

	useEffect(() => {
		if (!menuOpen) return undefined;
		const onKey = (event) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
				if (toggleRef.current) toggleRef.current.focus();
			}
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [menuOpen]);

	const ActiveIcon = (NAV_ITEMS.find((item) => item.id === active) || NAV_ITEMS[0]).Icon;

	return (
		<header className="siteHeader">
			<div className="container">
				<nav
					ref={barRef}
					className={`navBar${notchY !== null ? " hasNotch" : ""}${ready ? " isReady" : ""}`}
					aria-label="Primary"
					style={notchY !== null ? { "--notch-y": `${notchY}px` } : undefined}
				>
					<span className="navBg" aria-hidden="true">
						<span className="navBgFill" />
					</span>
					<span className="navBubble" aria-hidden="true">
						<ActiveIcon key={active} className="navBubbleIcon" />
					</span>

					<a href="#intro" className="logo" aria-label="VEECODESFORCE, back to top">
						<Logo className="logoMark" />
					</a>

					<ul id="primary-menu" className={`navLinks${menuOpen ? " isOpen" : ""}`}>
						{NAV_ITEMS.map(({ id, label, Icon }) => (
							<li key={id}>
								<a
									ref={(node) => {
										linkRefs.current[id] = node;
									}}
									href={`#${id}`}
									className="navLink"
									aria-current={active === id ? "true" : undefined}
									onClick={() => setMenuOpen(false)}
								>
									<Icon className="navLinkIcon" aria-hidden="true" />
									{label}
								</a>
							</li>
						))}
					</ul>

					<div className="navActions">
						<a href="#contact" className="btn btnPrimary navCta">
							Let’s connect
						</a>
						<button
							ref={toggleRef}
							type="button"
							className="menuToggle"
							aria-expanded={menuOpen}
							aria-controls="primary-menu"
							aria-label={menuOpen ? "Close menu" : "Open menu"}
							onClick={() => setMenuOpen((open) => !open)}
						>
							{menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
						</button>
					</div>
				</nav>
			</div>
		</header>
	);
};

export default Navbar;
