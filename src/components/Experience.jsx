import React from "react";
import { experience } from "../data/content";
import useReveal from "../hooks/useReveal";

const Experience = () => {
	const ref = useReveal();

	return (
		<section
			id="experience"
			className="section experience"
			aria-labelledby="experience-title"
			ref={ref}
		>
			<div className="container">
				<div className="sectionHeader centered">
					<p className="eyebrow">experience.log</p>
					<h2 id="experience-title" className="sectionTitle">
						Where I’ve worked
					</h2>
				</div>

				<ul className="companyRow">
					{experience.map((job, index) => (
						<li key={job.id} className="company reveal" style={{ "--i": index }}>
							<span className="companyLogo">
								<img src={job.logo} alt="" style={{ height: `${job.logoHeight}%` }} />
							</span>
							<span className="companyName">{job.company}</span>
							<span className="companyRole">{job.role}</span>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default Experience;
