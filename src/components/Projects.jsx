import React from "react";
import {
	SiBootstrap,
	SiFirebase,
	SiGithub,
	SiLaravel,
	SiMysql,
	SiReact,
	SiSalesforce,
} from "react-icons/si";
import { LuArrowUpRight, LuExternalLink } from "react-icons/lu";
import { links, projects, salesforceDemos } from "../data/content";
import useReveal from "../hooks/useReveal";

const STACK_ICONS = {
	React: SiReact,
	Firebase: SiFirebase,
	Laravel: SiLaravel,
	MySQL: SiMysql,
	Bootstrap: SiBootstrap,
};

const StackIcons = ({ stack }) => (
	<span className="stackIcons" aria-hidden="true">
		{stack.map((name) => {
			const Icon = STACK_ICONS[name];
			return Icon ? <Icon key={name} /> : null;
		})}
	</span>
);

// Client sites never show "View details", only "View site".
const CLIENT_CONTEXT = "Client project";

const PLACEHOLDER_TEXT = "To be added";

const ProjectCard = ({ project, index }) => {
	const detailsUrl = project.context === CLIENT_CONTEXT ? "" : project.repo;

	// Placeholder: same card shape, with a framed "coming soon" panel in place
	// of the screenshot and no buttons.
	if (project.placeholder) {
		return (
			<li className="projectItem reveal" style={{ "--i": index }}>
				<article className={`projectCard isPlaceholder theme-${project.theme}`}>
					<div className="projectHead">
						<div>
							<h3 className="projectTitle">{project.title}</h3>
							<p className="projectTagline">{project.tagline}</p>
						</div>
					</div>

					<dl className="projectFacts">
						<div>
							<dt className="projectFactLabel">Tech stack</dt>
							<dd className="projectFactValue">{PLACEHOLDER_TEXT}</dd>
						</div>
						<div>
							<dt className="projectFactLabel">Context</dt>
							<dd className="projectFactValue">{project.context}</dd>
						</div>
					</dl>

					<div className="projectMedia">
						<span className="projectLayer layer1" aria-hidden="true" />
						<span className="projectLayer layer2" aria-hidden="true" />
						<div className="projectComingSoon">
							<SiSalesforce aria-hidden="true" />
							<span>Demo coming soon</span>
						</div>
					</div>
				</article>
			</li>
		);
	}

	return (
		<li className="projectItem reveal" style={{ "--i": index }}>
			<article className={`projectCard theme-${project.theme}`}>
				<div className="projectHead">
					<div>
						<h3 className="projectTitle">{project.title}</h3>
						<p className="projectTagline">{project.tagline}</p>
					</div>
					<StackIcons stack={project.stack} />
				</div>

				<dl className="projectFacts">
					<div>
						<dt className="projectFactLabel">Tech stack</dt>
						<dd className="projectFactValue">{project.stack.join(" · ")}</dd>
					</div>
					<div>
						<dt className="projectFactLabel">Context</dt>
						<dd className="projectFactValue">{project.context}</dd>
					</div>
				</dl>

				<div className="projectMedia">
					<span className="projectLayer layer1" aria-hidden="true" />
					<span className="projectLayer layer2" aria-hidden="true" />
					<img
						src={project.image}
						alt={project.imageAlt}
						width="1920"
						height="1080"
						loading="lazy"
						className="projectImage"
					/>
				</div>

				{(detailsUrl || project.live) && (
					<div className="projectActions">
						{detailsUrl && (
							<a
								className="projectOpen"
								href={detailsUrl}
								target="_blank"
								rel="noreferrer"
							>
								View details
								<span className="visuallyHidden">
									{" "}
									for {project.title} on GitHub (opens in a new tab)
								</span>
								<span className="projectOpenIcon" aria-hidden="true">
									<LuArrowUpRight />
								</span>
							</a>
						)}
						{project.live && (
							<a
								className="projectSite"
								href={project.live}
								target="_blank"
								rel="noreferrer"
							>
								View site <LuExternalLink aria-hidden="true" />
								<span className="visuallyHidden">
									{" "}
									for {project.title} (opens in a new tab)
								</span>
							</a>
						)}
					</div>
				)}
			</article>
		</li>
	);
};

/* One layout for both project sections; `more` adds the GitHub link below. */
const ProjectSection = ({ id, className, eyebrow, title, lead, items, more = false }) => {
	const ref = useReveal({ threshold: 0.1 });
	return (
		<section
			id={id}
			className={`section projects ${className || ""}`.trim()}
			aria-labelledby={`${id}-title`}
			ref={ref}
		>
			<div className="container">
				<div className="sectionHeader centered">
					<p className="eyebrow">{eyebrow}</p>
					<h2 id={`${id}-title`} className="sectionTitle">
						{title}
					</h2>
					<p className="sectionLead">{lead}</p>
				</div>

				<ul className="projectGrid">
					{items.map((project, index) => (
						<ProjectCard key={project.id} project={project} index={index} />
					))}
				</ul>

				{more && (
					<div className="projectsMore">
						<a
							className="btn btnGhost"
							href={links.github}
							target="_blank"
							rel="noreferrer"
						>
							<SiGithub aria-hidden="true" /> Explore more on GitHub
							<span className="visuallyHidden"> (opens in a new tab)</span>
						</a>
					</div>
				)}
			</div>
		</section>
	);
};

export const SalesforceDemos = () => (
	<ProjectSection
		id="demos"
		className="demos"
		eyebrow="demos.run()"
		title="Salesforce demos"
		lead="Demos built on the Salesforce platform. Details to be added."
		items={salesforceDemos}
	/>
);

const Projects = () => (
	<ProjectSection
		id="projects"
		eyebrow="projects.list()"
		title="Things I’ve built"
		lead="Full-stack apps built with JavaScript (React), PHP (Laravel) and SQL. Explore the code or visit the live site."
		items={projects}
		more
	/>
);

export default Projects;
