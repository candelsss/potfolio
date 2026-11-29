export interface Project {
	slug: string;
	number: string;
	title: string;
	tagKey: string;
	description: string;
}

export const projects: Project[] = [
	{
		slug: "visera",
		number: "01",
		title: "Visera.",
		tagKey: "tag-visera",
		description:
			"Visera es un estudio creativo independiente que aporta valor real y tangible a las marcas a través de ideas frescas, diseños que conectan y campañas que impactan.",
	},
	{
		slug: "literal",
		number: "02",
		title: "Literal",
		tagKey: "tag-literal",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
	},
	{
		slug: "espacio-akaal",
		number: "03",
		title: "Espacio AKAAL",
		tagKey: "tag-espacio",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
	},
	{
		slug: "la-mesita",
		number: "04",
		title: "La Mesita",
		tagKey: "tag-mesita",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
	},
	{
		slug: "mode-studio",
		number: "05",
		title: "MODE studio",
		tagKey: "tag-mode",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud.",
	},
];
