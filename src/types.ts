export interface Project {
    id: number;
    name: string;
    authors: string[];
    description: string;
    image: string; // name of image in data folder
    imageAltText: string;
    url?: string;
    githubUrl?: string;
    appleUrl?: string;
    frontEndUrl?: string;
    backEndUrl?: string;
    devpostUrl?: string;
    caseStudyUrl?: string;
    tags: string[];
}

export interface Work {
    id: number;
    company: string;
    role: string;
    startDate: Date;
    endDate?: Date;
    bullets: string[];
    companyUrl: string;
    logo?: string; // name of logo in data folder
    tags: string[];
}

export interface Certification {
    id: number;
    title: string;
    issuingBody: string;
    credentialID?: string;
    issuingBodyUrl: string;
    verificationUrl?: string;
    issueDate: Date;
    expiryDate?: Date;
    certificationImage: string;
}

export enum retractableHeaderType {
    DANGER,
    SUCCESS,
    NORMAL,
}
export interface DialogueBox {
    title?: string;
    type: retractableHeaderType;
    markdown: string;
    startOpen?: boolean;
}

export abstract class Blog {
    abstract id: string;
    abstract kind: 'annual' | 'static';
    abstract name: string;
    abstract summary: string;
    abstract tags?: string[];
    abstract posts: BlogPost[] | Record<number, BlogPost[]>; // year: posts[]
}

export interface AnnualBlog extends Blog {
    kind: 'annual';
    posts: Record<number, BlogPost[]>; // year: posts[]
}

export interface StaticBlog extends Blog {
    kind: 'static';
    posts: BlogPost[];
}

export interface BlogPost {
    id: string;
    title: string;
    date: Date;
    summary: string;
    tags: string[];
    markdown: string;
    prePostDialogueBoxes?: DialogueBox[]; // Whether to show the Advent of Code explanation box
}
