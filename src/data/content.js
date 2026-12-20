/*
 * Site content — single source of truth.
 *
 * Every fact here comes from the existing site or its git history.
 */

import adminBadge from "../images/2025-03_Badge_SF-Certified_Platform-Admin_High-Res.png";
import accountEngagementBadge from "../images/2023-07_Badge_SF-Certified_MC-AE-Specialist_High-Res.png";
import aiAssociateBadge from "../images/2023-07_Badge_SF-Certified_AI-Associate_High-Res.png";
import simpalaLogo from "../images/Simpala-Logo.jpeg";
import marcloudLogo from "../images/Marcloud-Logo.jpeg";
import ricsLogo from "../images/RICS-LOGO.png";
import bootsLogo from "../images/Boots-UK-Logo.png";
import nivaShot from "../images/NIVA.png";
import ticketlyShot from "../images/ticketly.png";
import frugalShot from "../images/fdeskmob.png";

export const profile = {
	displayName: "Vcf",
	brand: "VEECODESFORCE",
	tagline: "Salesforce, engineered right",
	// How you describe yourself today (past job titles stay as they were in `experience`)
	role: "Salesforce Developer",
	summary:
		"Salesforce developer building on the platform with Apex, Lightning Web Components, JavaScript and SQL, backed by 3+ years delivering Salesforce and Marketing Cloud solutions.",
};

export const links = {
	github: "https://github.com/vivyankonjera?tab=repositories",
	linkedin: "https://linkedin.com/in/vivya-nkonjera-114a712bb",
	trailblazer: "https://www.salesforce.com/trailblazer/sb7kb73xxtqfenwrfn",
};

export const about = {
	paragraphs: [
		"I’m a Salesforce developer with over three years of hands-on experience. I build with Apex, Lightning Web Components and SOQL/SQL to extend Salesforce where standard functionality falls short, and I’m comfortable across the stack, from JavaScript and HTML/CSS through to data.",
		"My work spans end-to-end delivery: data modelling, integrations, automation and reporting on Salesforce Core, alongside Marketing Cloud and Account Engagement. I work across solution design and build so implementations stay maintainable, performant and ready to scale.",
		"Before Salesforce, I hand-coded HTML, CSS and JavaScript templates and landing pages for brands like Boots UK, and I’ve built full-stack apps with React, PHP and MySQL.",
	],
	stats: [
		{ value: "3+", label: "years hands-on Salesforce delivery" },
		{ value: "3", label: "Salesforce certifications" },
		{
			value: "Apex · LWC · JS · SQL",
			label: "core development stack",
			isText: true,
		},
	],
	certifications: [
		{
			name: "Salesforce Certified Platform Administrator",
			image: adminBadge,
		},
		{
			name: "Salesforce Certified Marketing Cloud Account Engagement Specialist",
			image: accountEngagementBadge,
		},
		{
			name: "Salesforce Certified AI Associate",
			image: aiAssociateBadge,
		},
	],
};

export const experience = [
	{
		id: "simpala",
		company: "Simpala",
		role: "Salesforce Technical Consultant",
		logo: simpalaLogo,
		summary:
			"Apex and Lightning Web Component customisations, Salesforce Core administration and automation, plus Marketing Cloud and Account Engagement delivery.",
		description:
			"Customised Salesforce instances using Apex and Lightning Web Components (LWC) to meet unique client requirements. Managed Salesforce Core administration, including user management, data integrity and process automation, and created dashboards and reports to deliver actionable business insights. Delivered marketing automation, lead nurturing and campaign optimisation across Marketing Cloud and Account Engagement (Pardot), building campaigns with Email Studio, Journey Builder, Automation Studio and Content Builder, and developing AMPscript-based dynamic personalisation.",
		tools: [
			"Apex",
			"LWC",
			"Salesforce Core",
			"Marketing Cloud",
			"Account Engagement",
			"AMPscript",
		],
	},
	{
		id: "marcloud",
		company: "Marcloud Consulting",
		role: "Account Engagement Consultant",
		logo: marcloudLogo,
		summary:
			"HTML, CSS and JavaScript templates and landing pages, plus Account Engagement automation integrated with Salesforce Core.",
		description:
			"Built dynamic email templates and landing pages using HTML, CSS and JavaScript, aligned with brand guidelines and campaign objectives. Integrated Account Engagement with Salesforce Core to enable accurate lead tracking, seamless data flow and actionable reporting for sales teams. Developed automation rules, completion actions and segmentation lists to streamline lead qualification and assignment, and built Engagement Studio programs for personalised, multi-touch journeys.",
		tools: [
			"HTML",
			"CSS",
			"JavaScript",
			"Account Engagement",
			"Engagement Studio",
		],
	},
	{
		id: "rics",
		company: "RICS",
		role: "CRM Technical Specialist",
		logo: ricsLogo,
		summary:
			"Custom HTML email templates and automated communications in Adobe Campaign Standard.",
		description:
			"Created custom HTML email templates and automated marketing communications using Adobe Campaign Standard, improving operational efficiency across business units. Managed the communications calendar through Monday.com for streamlined planning and execution, and provided email best practice guidance to maintain brand consistency and audience engagement.",
		tools: ["HTML email", "Adobe Campaign Standard", "Monday.com"],
	},
	{
		id: "boots",
		company: "Boots UK",
		role: "Adobe Campaign Specialist",
		logo: bootsLogo,
		summary:
			"HTML, CSS and JavaScript templates in Adobe Campaign Classic and AEM, Movable Ink personalisation and Airship app messaging.",
		description:
			"Developed email templates in Adobe Campaign Classic and Adobe Experience Manager using HTML, CSS and JavaScript, supporting scalable, brand-aligned digital campaigns. Integrated Movable Ink to add dynamic, personalised content, managed mobile app communications via Airship for targeted, real-time messaging, and coordinated multi-channel delivery to keep messaging consistent and on time.",
		tools: [
			"HTML",
			"CSS",
			"JavaScript",
			"Adobe Campaign Classic",
			"Adobe Experience Manager",
			"Movable Ink",
			"Airship",
		],
	},
];

/*
 * Card buttons: `live` adds "View site"; `repo` adds "View details" (GitHub),
 * except when `context` is "Client project".
 */
export const projects = [
	{
		id: "NIVA",
		title: "NIVA",
		tagline: "Client site for local business",
		theme: "orange",
		image: nivaShot,
		imageAlt: "NIVA Hero page",
		stack: ["React", "vitejs"],
		context: "Client project",
		repo: "",
		live: "https://weareniva.com/",
	},
	{
		id: "ticketly",
		title: "Ticketly",
		tagline: "Helpdesk for website issues",
		theme: "indigo",
		image: ticketlyShot,
		imageAlt: "Ticketly login screen with a glowing globe illustration",
		stack: ["React", "Firebase"],
		context: "Personal project",
		repo: "https://github.com/vivyankonjera/ticketly",
		live: "",
	},
	{
		id: "frugal",
		title: "Frugal",
		tagline: "Expense monitor web app",
		theme: "green",
		image: frugalShot,
		imageAlt: "Frugal expense monitor login page with a green navigation bar",
		stack: ["Laravel", "MySQL", "Bootstrap"],
		context: "Personal project",
		repo: "https://github.com/vivyankonjera/frugal",
		live: "",
	},
];

/*
 * Salesforce demos (shown above the projects). Placeholders for now: replace
 * each entry with a real one in the same shape as `projects`, and drop
 * `placeholder: true` once it has a screenshot and links.
 */
export const salesforceDemos = [
	{
		id: "demo-1",
		placeholder: true,
		title: "Salesforce demo 1",
		tagline: "Demo details to be added",
		theme: "blue",
		context: "Salesforce demo",
	},
	{
		id: "demo-2",
		placeholder: true,
		title: "Salesforce demo 2",
		tagline: "Demo details to be added",
		theme: "blue",
		context: "Salesforce demo",
	},
];
