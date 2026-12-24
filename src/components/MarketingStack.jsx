import React from "react";
import {
	LuArchive,
	LuChevronLeft,
	LuClock,
	LuGift,
	LuMail,
	LuMessageSquare,
	LuSplit,
	LuTrash2,
	LuUserPlus,
} from "react-icons/lu";
import Logo from "./Logo";

const EmailScreen = () => (
	<svg viewBox="0 0 360 500" aria-hidden="true" focusable="false">
		<defs>
			<linearGradient id="mailHero" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stopColor="#d4237f" />
				<stop offset="1" stopColor="#ff8a3d" />
			</linearGradient>
			<clipPath id="mailHeroClip">
				<rect x="20" y="186" width="320" height="176" rx="18" />
			</clipPath>
		</defs>
		<rect width="360" height="500" fill="#fff" />

		{/* Status bar */}
		<text x="26" y="33" className="mockStrong" fontSize="14">
			9:41
		</text>
		<g fill="#1f2023">
			<rect x="276" y="28" width="3" height="5" rx="1" />
			<rect x="281" y="25" width="3" height="8" rx="1" />
			<rect x="286" y="22" width="3" height="11" rx="1" />
			<rect x="306" y="23" width="18" height="9" rx="2" />
			<rect x="326" y="25.5" width="2" height="4" rx="1" />
		</g>
		<rect x="304" y="21" width="22" height="13" rx="4" fill="none" stroke="#1f2023" strokeOpacity="0.4" />

		{/* Mail toolbar */}
		<g color="#45474c">
			<LuChevronLeft x="20" y="54" size="24" />
			<LuArchive x="276" y="56" size="20" />
			<LuTrash2 x="314" y="56" size="20" />
		</g>
		<path d="M0 92H360" stroke="#d9dadc" />

		{/* Subject and sender */}
		<text x="24" y="124" className="mockDisplay" fontSize="21">
			Welcome aboard, Alex
		</text>
		<circle cx="40" cy="154" r="16" fill="#2a2b2f" />
		<svg x="30" y="145.5" width="20" height="18" viewBox="0 0 20 18" color="#fff">
			<Logo />
		</svg>
		<text x="66" y="152" className="mockStrong" fontSize="13">
			VEECODESFORCE
		</text>
		<text x="66" y="168" className="mockMuted" fontSize="12">
			to Alex
		</text>

		{/* Email body */}
		<g clipPath="url(#mailHeroClip)">
			<rect x="20" y="186" width="320" height="176" fill="url(#mailHero)" />
			<circle cx="318" cy="206" r="74" fill="#fff" opacity="0.14" />
			<circle cx="318" cy="206" r="44" fill="#fff" opacity="0.18" />
		</g>
		<text x="40" y="232" className="mockDisplay" fontSize="27" style={{ fill: "#fff" }}>
			<tspan x="40">Good things</tspan>
			<tspan x="40" dy="31">
				start here.
			</tspan>
		</text>
		<rect x="40" y="298" width="112" height="38" rx="19" fill="#fff" />
		<text x="96" y="322" className="mockStrong" fontSize="14" textAnchor="middle">
			Get started
		</text>

		<text x="24" y="396" className="mockStrong" fontSize="15">
			Hi Alex,
		</text>
		<g fill="#e3e4e6">
			<rect x="24" y="412" width="300" height="9" rx="4.5" />
			<rect x="24" y="430" width="270" height="9" rx="4.5" />
			<rect x="24" y="448" width="180" height="9" rx="4.5" />
		</g>
	</svg>
);

const Step = ({ x, y, width, Icon, title, accent }) => (
	<g>
		<rect x={x} y={y} width={width} height="42" rx="12" fill="#3a3b40" stroke="#fff" strokeOpacity="0.1" />
		<rect x={x + 7} y={y + 7} width="28" height="28" rx="8" fill={accent} />
		<g color="#1f2023">
			<Icon x={x + 13} y={y + 13} size="16" />
		</g>
		<text x={x + 44} y={y + 26} className="mockOnDark" fontSize="13.5">
			{title}
		</text>
	</g>
);

const JourneyBoard = () => (
	<svg viewBox="0 0 340 350" aria-hidden="true" focusable="false">
		<defs>
			<pattern id="journeyDots" width="18" height="18" patternUnits="userSpaceOnUse">
				<circle cx="2" cy="2" r="1" fill="#fff" opacity="0.1" />
			</pattern>
		</defs>
		<rect width="340" height="350" fill="#2a2b2f" />
		<rect width="340" height="350" fill="url(#journeyDots)" />

		<text x="24" y="38" className="mockDisplay" fontSize="18" style={{ fill: "#fff" }}>
			Welcome journey
		</text>
		<rect x="250" y="20" width="66" height="26" rx="13" fill="#ff8a3d" fillOpacity="0.18" />
		<circle cx="264" cy="33" r="3.5" fill="#ff8a3d" />
		<text x="273" y="37.5" fontSize="12.5" className="mockOnDark" style={{ fill: "#ffc79a" }}>
			Active
		</text>

		{/* Connectors */}
		<g fill="none" stroke="#ff8a3d" strokeWidth="2" strokeLinecap="round">
			<path d="M170 104V122M170 164V178M170 206V220" />
			<path d="M118 235H98Q86 235 86 247V286M222 235H242Q254 235 254 247V286" />
		</g>

		<Step x={78} y={62} width={184} Icon={LuUserPlus} title="New subscriber" accent="#ffc79a" />
		<Step x={78} y={122} width={184} Icon={LuMail} title="Welcome email" accent="#ff8a3d" />

		<rect x="117" y="178" width="106" height="28" rx="14" fill="#2a2b2f" stroke="#fff" strokeOpacity="0.28" />
		<g color="#ffc79a">
			<LuClock x="129" y="185" size="14" />
		</g>
		<text x="150" y="196.5" className="mockOnDark" fontSize="12.5">
			Wait 2 days
		</text>

		<rect x="118" y="220" width="104" height="30" rx="15" fill="#fff" />
		<g color="#1f2023">
			<LuSplit x="131" y="227" size="16" />
		</g>
		<text x="153" y="239.5" className="mockStrong" fontSize="13">
			Opened?
		</text>

		<g fill="#2a2b2f">
			<rect x="70" y="256" width="32" height="18" />
			<rect x="240" y="256" width="28" height="18" />
		</g>
		<g className="mockOnDark" fontSize="12.5" textAnchor="middle">
			<text x="86" y="269.5">
				Yes
			</text>
			<text x="254" y="269.5">
				No
			</text>
		</g>

		<Step x={18} y={286} width={140} Icon={LuGift} title="Send offer" accent="#ff8a3d" />
		<Step x={176} y={286} width={146} Icon={LuMessageSquare} title="Text reminder" accent="#ffc79a" />
	</svg>
);

const MarketingStack = () => (
	<div
		className="mediaStack reveal"
		style={{ "--i": 1 }}
		role="img"
		aria-label="A welcome email open on a phone, with the automated email journey that sends it layered in front"
	>
		<div className="mediaCard mediaCardBack">
			<EmailScreen />
		</div>
		<div className="mediaCard mediaCardFront">
			<JourneyBoard />
		</div>
	</div>
);

export default MarketingStack;
