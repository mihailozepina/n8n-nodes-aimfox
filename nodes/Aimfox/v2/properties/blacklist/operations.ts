import { INodeProperties } from 'n8n-workflow';

export const blacklistOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['blacklist'],
		},
	},
	options: [
		{
			name: 'Add Companies to Blacklist',
			value: 'addCompaniesToBlacklist',
			action: 'Add companies to blacklist',
			description: 'Add multiple LinkedIn companies to the blacklist',
			routing: {
				request: {
					method: 'POST',
					url: '/blacklist-companies',
					headers: {},
					body: {
						companies: '={{$parameter["companyUrls"].split(",").map(url => url.trim())}}',
					},
				},
			},
		},
		{
			name: 'Add Profile to Blacklist',
			value: 'addProfileToBlacklist',
			action: 'Add profile to blacklist',
			description: 'Add profile to the blacklist using the profile URN',
			routing: {
				request: {
					method: 'POST',
					url: '=/blacklist/{{$parameter["profileUrn"]}}',
					headers: {},
				},
			},
		},
		{
			name: 'Add Profiles to Blacklist',
			value: 'addProfilesToBlacklist',
			action: 'Add profiles to blacklist',
			description: 'Blacklist one or more LinkedIn profiles by URL',
			routing: {
				request: {
					method: 'POST',
					url: '/blacklist',
					body: {
						urls: '={{$parameter["profileUrls"].split(",").map(url => url.trim())}}',
					},
				},
			},
		},
		{
			name: 'Get Blacklisted Profile Facet',
			value: 'getBlacklistedProfileFacet',
			action: 'Get a blacklisted profile facet',
			description:
				'Get the values of one filter among the blacklisted profiles, with a count for each',
			routing: {
				request: {
					method: 'POST',
					url: '=/blacklist:search/facets/{{$parameter["facetName"]}}',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'Get Blacklisted Profiles Count',
			value: 'getBlacklistedProfilesCount',
			action: 'Count blacklisted profiles',
			description: 'Count the blacklisted profiles that match the filters',
			routing: {
				request: {
					method: 'POST',
					url: '/blacklist:search/total',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'List Blacklisted Companies',
			value: 'listBlacklistedCompanies',
			action: 'List blacklisted companies',
			description: 'List all blacklisted LinkedIn companies in the workspace',
			routing: {
				request: {
					method: 'GET',
					url: '/blacklist-companies',
					headers: {},
				},
			},
		},
		{
			name: 'List Blacklisted Profiles',
			value: 'listBlacklist',
			action: 'List blacklisted profiles',
			description: 'List one page of blacklisted profiles in the workspace',
			routing: {
				request: {
					method: 'POST',
					url: '/blacklist:search',
					headers: {},
					qs: {
						page: '={{$parameter["page"]}}',
						size: '={{$parameter["size"]}}',
					},
					body: {},
				},
			},
		},
		{
			name: 'Remove Company From Blacklist',
			value: 'removeCompanyFromBlacklist',
			action: 'Remove company from blacklist',
			description: 'Remove a LinkedIn company from the blacklist using the company URN',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/blacklist-companies/{{$parameter["companyUrn"]}}',
					headers: {},
				},
			},
		},
		{
			name: 'Remove Profile From Blacklist',
			value: 'removeProfileFromBlacklist',
			action: 'Remove profile from blacklist',
			description: 'Remove profile from the blacklist using the profile URN',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/blacklist/{{$parameter["profileUrn"]}}',
					headers: {},
				},
			},
		},
	],
	default: 'listBlacklist',
};
