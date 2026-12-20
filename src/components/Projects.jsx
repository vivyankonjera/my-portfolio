import React from "react";
import {
	SiBootstrap,
	SiFirebase,
	SiGithub,
	SiLaravel,
	SiMysql,
	SiReact,
} from "react-icons/si";
import { LuArrowUpRight, LuExternalLink } from "react-icons/lu";
import { links, projects } from "../data/content";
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

const ProjectCard = ({ project, index }) => {
	const detailsUrl = project.context === CLIENT_CONTEXT ? "" : project.repo;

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

const Projects = () => {
	const ref = useReveal({ threshold: 0.1 });
	return (
		<section id="projects" className="section projects" aria-labelledby="projects-title" ref={ref}>
			<div className="container">
				<div className="sectionHeader centered">
					<p className="eyebrow">projects.list()</p>
					<h2 id="projects-title" className="sectionTitle">
						Things I’ve built
					</h2>
					<p className="sectionLead">
						Full-stack apps built with JavaScript (React), PHP (Laravel) and SQL.
						Explore the code or visit the live site.
					</p>
				</div>

				<ul className="projectGrid">
					{projects.map((project, index) => (
						<ProjectCard key={project.id} project={project} index={index} />
					))}
				</ul>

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
			</div>
		</section>
	);
};

export default Projects;
