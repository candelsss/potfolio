export interface Project {
	slug: string;
	number: string;
	title: string;
	tagKey: string;
	description: string[];
	client: string;
	clientLabel?: { es: string; en: string };
	type: { es: string; en: string };
	stack: string[];
	role?: string;
	year?: string;
	link?: string;
}

export const projects: Project[] = [
	{
		slug: "candels",
		number: "00",
		title: "Candels.",
		tagKey: "tag-candels",
		description: ["Portfolio personal de Candela, diseñadora UX/UI y desarrolladora front-end."],
		client: "CANDE",
		clientLabel: { es: "NOMBRE", en: "NAME" },
		type: { es: "Portfolio web", en: "Web portfolio" },
		stack: ["Astro", "TypeScript", "CSS"],
		role: "ux/ui | front-end",
		year: "2026",
		link: "https://candels.es/",
	},
	{
		slug: "visera",
		number: "01",
		title: "Visera.",
		tagKey: "tag-visera",
		description: [
			"Visera es un estudio creativo independiente que aporta valor real y tangible a las marcas a través de ideas frescas, diseños que conectan y campañas que impactan.",
		],
		client: "Visera Estudio",
		type: { es: "Sitio web", en: "Website" },
		stack: ["Next.js", "React", "CSS"],
		role: "ux/ui | front-end",
		year: "2026",
		link: "https://viseraestudio.es/",
	},
	{
		slug: "literal",
		number: "02",
		title: "Literal",
		tagKey: "tag-literal",
		description: [
			"No vamos a contarte cómo vivir tu vida para dejar de ser uno más. Simplemente, hazlo. No vamos a enseñarte nada que no puedas entender. El secreto está en no perder de vista lo esencial. Y, por eso, aquí no hay secretos. No vamos a descubrirte un mundo nuevo, porque siempre vamos a mostrarte las cosas como son. Y no, no vamos a darle muchas vueltas. Así, será imposible que te pierdas. Porque para ser diferente sólo tienes que expresarte. Así. Tal cual. Como quieras, como eres. Literal.",
		],
		client: "LITERAL",
		type: { es: "Sitio web (próximamente e-commerce)", en: "Website (e-commerce coming soon)" },
		stack: ["Astro", "TypeScript"],
		role: "front-end",
		year: "2025",
		link: "https://literal-literal.es/",
	},
	{
		slug: "espacio-akaal",
		number: "03",
		title: "Espacio AKAAL",
		tagKey: "tag-espacio",
		description: [
			"La práctica empieza antes de poner los pies sobre la esterilla. Empieza cuando decides venir a Espacio Akaal, cuando dejas el móvil, sueltas el ruido de fuera y te regalas un momento para ti. Aquí no hay prisa ni comparación: solo tu respiración, tu cuerpo y el tiempo que decides dedicarte. Un espacio pensado para que, al salir, te lleves algo más que una clase — te lleves calma.",
		],
		client: "Espacio AKAAL",
		type: { es: "Sitio web", en: "Website" },
		stack: ["Next.js", "React"],
		role: "ux/ui | diseño web | front-end",
		year: "2025",
		link: "https://espacioakaal.com/",
	},
	/* La Mesita rehizo su web por completo — comentado hasta decidir si se actualiza o se quita.
	{
		slug: "la-mesita",
		number: "04",
		title: "La Mesita",
		tagKey: "tag-mesita",
		description: [
			"No hace falta una gran mesa.",
			"Ni mantel de lino, ni invitación formal.",
			"El mejor momento cabe en un rincón del balcón, la encimera de la cocina, la pausa entre dos cosas, el brindis antes de la comida.",
			"La Mesita nace de ahí.",
			"De lo pequeño que se hace grande. Del sabor que no necesita excusas. De lo que se comparte sin ceremonia, pero con amor.",
			"Somos de acá.",
			"De los sabores que tienen historia, de los gestos simples que se repiten con cariño.",
		],
		client: "La Mesita",
		type: { es: "Landing", en: "Landing page" },
		stack: ["React Router"],
		role: "ux/ui | diseño web | front-end",
		year: "2025",
		link: "https://lamesita.es/",
	},
	*/
	{
		slug: "mode-studio",
		number: "04",
		title: "MODE studio",
		tagKey: "tag-mode",
		description: [
			"La luz que cambia a lo largo del día. La textura de un ladrillo que lleva décadas ahí. El tacto de la madera en una puerta que se abre cada mañana. En Mode Studio, la arquitectura parte de esos detalles. Su web los recoge en imágenes y deja espacio para recorrer cada proyecto con calma, como quien entra por primera vez en una casa y se queda un rato mirando.",
		],
		client: "MODE studio",
		type: { es: "Portfolio web", en: "Web portfolio" },
		stack: ["Astro", "React"],
		role: "ux/ui | diseño web | front-end",
		year: "2024",
		link: "https://mode-studio.es/",
	},
];
