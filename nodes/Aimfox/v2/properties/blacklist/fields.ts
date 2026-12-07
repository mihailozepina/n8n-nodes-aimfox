import { INodeProperties } from 'n8n-workflow';

export const blacklistFields: INodeProperties[] = [
	{
		displayName: 'Profile URN',
		name: 'profileUrn',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['addProfileToBlacklist', 'removeProfileFromBlacklist'],
			},
		},
		default: '',
		placeholder: 'ACoAAAK-hCcB6RvA71OCuRk-JHYpV6FFKIjbxpY',
		description: 'The LinkedIn URN of the profile',
		required: true,
	},
	{
		displayName: 'Company URLs',
		name: 'companyUrls',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['addCompaniesToBlacklist'],
			},
		},
		default: '',
		placeholder:
			'https://www.linkedin.com/company/aimfox/, https://www.linkedin.com/company/google/',
		description: 'Comma-separated list of LinkedIn company URLs to add to the blacklist',
		required: true,
	},
	{
		displayName: 'Company URN',
		name: 'companyUrn',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['removeCompanyFromBlacklist'],
			},
		},
		default: '',
		placeholder: '2568197',
		description: 'The LinkedIn URN of the company to remove from the blacklist',
		required: true,
	},
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['listBlacklist'],
			},
		},
		default: 0,
		description: 'Page to return, starting at 0',
	},
	{
		displayName: 'Page Size',
		name: 'size',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['listBlacklist'],
			},
		},
		default: 100,
		description: 'How many profiles to return per page',
	},
	{
		displayName: 'Profile URLs',
		name: 'profileUrls',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['addProfilesToBlacklist'],
			},
		},
		default: '',
		placeholder: 'https://www.linkedin.com/in/john-doe/, https://www.linkedin.com/in/jane-doe/',
		description: 'Comma-separated list of LinkedIn profile URLs to blacklist',
	},
	{
		displayName: 'Facet',
		name: 'facetName',
		type: 'options',
		required: true,
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['getBlacklistedProfileFacet'],
			},
		},
		options: [
			{ name: 'Current Companies', value: 'current_companies' },
			{ name: 'Languages', value: 'languages' },
			{ name: 'Locations', value: 'locations' },
			{ name: 'Past Companies', value: 'past_companies' },
			{ name: 'Premium', value: 'premium' },
			{ name: 'Schools', value: 'schools' },
		],
		default: 'locations',
		description: 'The filter to return values for',
	},
	{
		displayName: 'Filters (JSON)',
		name: 'filters',
		type: 'json',
		displayOptions: {
			show: {
				resource: ['blacklist'],
				operation: ['getBlacklistedProfileFacet', 'getBlacklistedProfilesCount'],
			},
		},
		default: '{}',
		description:
			'Search filters, for example {"keyword": "recruiter"}. Leave {} to match everything. See Get Blacklisted Profiles Count in the Aimfox API docs.',
	},
];
