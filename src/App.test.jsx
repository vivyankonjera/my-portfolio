import { render, screen, within } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
	window.matchMedia =
		window.matchMedia ||
		(() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
	window.IntersectionObserver = class {
		observe() {}
		unobserve() {}
		disconnect() {}
	};
});

test("renders the main sections", () => {
	render(<App />);
	expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/VEECODESFORCE/);
	expect(screen.getByRole("heading", { name: /campaigns that land/i })).toBeInTheDocument();
	expect(screen.getByRole("heading", { name: /where i’ve worked/i })).toBeInTheDocument();
	expect(screen.getByRole("heading", { name: /things i’ve built/i })).toBeInTheDocument();
	expect(screen.getByRole("heading", { name: /keep in touch/i })).toBeInTheDocument();
});

test("lists every company with its job title", () => {
	render(<App />);
	const section = screen.getByRole("region", { name: /where i’ve worked/i });
	const items = within(section).getAllByRole("listitem");
	expect(items).toHaveLength(5);
	expect(items[2]).toHaveTextContent(/RICS.*CRM Technical Specialist/);
});
