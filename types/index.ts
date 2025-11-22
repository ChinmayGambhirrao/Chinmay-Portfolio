export interface Project {
    id: string;
    title: string;
    description?: string;
    category: string;
    link?: string;
    points?: string[];
}

export interface NavItem {
    label: string;
    href: string;
}

export interface Skill {
    name: string;
    level: number;
}