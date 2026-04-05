export interface ISlugOptional {
	slug?: string
}

export interface ISlug {
	slug: string
}

export interface ISlugParams {
	params: Promise<ISlugOptional>
}
