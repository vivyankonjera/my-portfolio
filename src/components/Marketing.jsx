import React from "react";
import { marketing } from "../data/content";
import useReveal from "../hooks/useReveal";
import MarketingStack from "./MarketingStack";

const Marketing = () => {
	const ref = useReveal();

	return (
		<section id="marketing" className="section marketing" aria-labelledby="marketing-title" ref={ref}>
			<div className="container">
				<div className="marketingGrid">
					<div className="aboutCopy marketingCopy reveal">
						<p className="eyebrow">marketing.journey()</p>
						<h2 id="marketing-title" className="sectionTitle">
							Campaigns that land <span className="markText">at the right moment.</span>
						</h2>
						{marketing.paragraphs.map((text) => (
							<p key={text.slice(0, 24)} className="aboutText">
								{text}
							</p>
						))}
					</div>

					<MarketingStack />
				</div>
			</div>
		</section>
	);
};

export default Marketing;
