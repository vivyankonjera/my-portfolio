import adminBadge from "../images/2025-03_Badge_SF-Certified_Platform-Admin_High-Res.png";
import accountEngagementBadge from "../images/2023-07_Badge_SF-Certified_MC-AE-Specialist_High-Res.png";
import aiAssociateBadge from "../images/2023-07_Badge_SF-Certified_AI-Associate_High-Res.png";
import expeditionerBadge from "../images/trailhead-expeditioner.png";
import simpalaLogo from "../images/companies/simpala.svg";
import marcloudLogo from "../images/companies/marcloud.svg";
import ricsLogo from "../images/companies/rics.svg";
import bootsLogo from "../images/companies/boots.svg";
import xeroLogo from "../images/companies/xero.svg";
import nivaShot from "../images/NIVA.png";
import ticketlyShot from "../images/ticketly.png";
import frugalShot from "../images/fdeskmob.png";

export const profile = {
	displayName: "Vcf",
	brand: "VEECODESFORCE",
	tagline: "Salesforce, engineered right",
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
		"Salesforce solutions tailored to your team, extending standard functionality with a flow first approach, custom Apex(where necessary). No software is ever error free, so my approach is to constanstly test and reiterate.",
		"From data modelling and integrations to automation and reporting, I work to create maintainable, high-performing solutions that grow with business needs. A constant learner and adept problem solver, I enjoy finding thoughtful ways to make systems work better for the people who use them.",
	],
	stats: [
		{ value: "3+", label: "years of Salesforce delivery" },
		{ value: "3", label: "Salesforce certifications" },
	],
	// From your Trailhead profile, December 2026: update these as they grow
	trailhead: {
		rank: "Expeditioner",
		image: expeditionerBadge,
		stats: [
			{ value: "71", label: "Badges" },
			{ value: "73,825", label: "Points" },
			{ value: "9", label: "Trails" },
		],
	},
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

export const marketing = {
	paragraphs: [
		"Alongside development, I build and automate email marketing that reaches customers at the right time, from one-off campaigns to lead-nurturing journeys in Marketing Cloud and Account Engagement (Pardot).",
		"Crafting polished, on-brand emails and landing pages, balancing accessibility, deliverability and design. Content is personalised for each reader, and lead activity is connected to Salesforce(Or your CRM of choice) so sales teams know who to follow up with.",
	],
};

export const experience = [
	{
		id: "simpala",
		company: "Simpala",
		role: "Salesforce Technical Consultant",
		logo: simpalaLogo,
		logoHeight: 86,
	},
	{
		id: "marcloud",
		company: "Marcloud Consulting",
		role: "Account Engagement Consultant",
		logo: marcloudLogo,
		logoHeight: 78,
	},
	{
		id: "rics",
		company: "RICS",
		role: "CRM Technical Specialist",
		logo: ricsLogo,
		logoHeight: 100,
	},
	{
		id: "boots",
		company: "Boots UK",
		role: "Adobe Campaign Specialist",
		logo: bootsLogo,
		logoHeight: 88,
	},
	{
		id: "xero",
		company: "Xero",
		role: "Marketing Automation Specialist",
		logo: xeroLogo,
		logoHeight: 100,
	},
];

export const projects = [
	{
		id: "NIVA",
		title: "NIVA",
		tagline: "Client site for local business",
		theme: "sky",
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
