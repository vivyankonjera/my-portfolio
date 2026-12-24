import React from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { about, links } from "../data/content";
import useReveal from "../hooks/useReveal";

const About = () => {
	const ref = useReveal();

	return (
		<section
			id="about"
			className="section about"
			aria-labelledby="about-title"
			ref={ref}
		>
			<div className="container">
				<div className="aboutGrid">
					<div className="aboutCopy reveal">
						<p className="eyebrow">about.me</p>
						<h2 id="about-title" className="sectionTitle">
							Code that extends Salesforce,{" "}
							<span className="markText">built to scale.</span>
						</h2>
						{about.paragraphs.map((text) => (
							<p key={text.slice(0, 24)} className="aboutText">
								{text}
							</p>
						))}
					</div>

					<aside className="aboutSide" aria-label="At a glance">
						<ul className="statGrid">
							{about.stats.map((stat, index) => (
								<li
									key={stat.label}
									className="statCard reveal"
									style={{ "--i": index + 1 }}
								>
									<span className="statValue">{stat.value}</span>
									<span className="statLabel">{stat.label}</span>
								</li>
							))}
						</ul>

						<div className="certCard reveal" style={{ "--i": 3 }}>
							<div className="trailHeader">
								<h3 className="miniTitle">Trailhead</h3>
								<a
									className="trailLink"
									href={links.trailblazer}
									target="_blank"
									rel="noopener noreferrer"
								>
									View profile
									<LuArrowUpRight aria-hidden="true" />
									<span className="visuallyHidden">
										{" "}
										on Trailhead (opens in a new tab)
									</span>
								</a>
							</div>
							<div className="trailBody">
								<img
									className="trailBadge"
									src={about.trailhead.image}
									alt={`${about.trailhead.rank} rank`}
									loading="lazy"
								/>
								<ul className="trailStats">
									{about.trailhead.stats.map((stat) => (
										<li key={stat.label}>
											<span className="trailValue">{stat.value}</span>
											<span className="statLabel">{stat.label}</span>
										</li>
									))}
								</ul>
							</div>
						</div>

						<div className="certCard reveal" style={{ "--i": 4 }}>
							<h3 className="miniTitle">Certifications</h3>
							<ul className="certList">
								{about.certifications.map((cert) => (
									<li key={cert.name} className="certItem">
										<img
											src={cert.image}
											alt=""
											width="56"
											height="56"
											loading="lazy"
										/>
										<span>
											<strong>{cert.name}</strong>
										</span>
									</li>
								))}
							</ul>
						</div>
					</aside>
				</div>
			</div>
		</section>
	);
};

export default About;
