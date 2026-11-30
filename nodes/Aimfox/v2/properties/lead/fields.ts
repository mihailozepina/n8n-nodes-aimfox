import { INodeProperties } from 'n8n-workflow';

export const leadFields: INodeProperties[] = [
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: [
					'getLead',
					'getLeadJourney',
					'addLabelToLead',
					'removeLabelFromLead',
					'addNoteToLead',
				],
			},
		},
		default: '',
		placeholder: '1113575872',
		description: 'The LinkedIn ID of the lead to retrieve',
		required: true,
	},
	{
		displayName: 'Account ID',
		name: 'accountId',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['getLeadCustomVariables'],
			},
		},
		default: '',
		placeholder: '885983605',
		description: 'The ID of the account that owns the lead',
		required: true,
	},
	{
		displayName: 'Lead URN',
		name: 'leadUrn',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['getLeadCustomVariables'],
			},
		},
		default: '',
		placeholder: 'ACoAAALFnSUBDfSrz2kO3C8PelRi1DHIPNWuOlo',
		description: 'The LinkedIn URN of the lead',
		required: true,
	},
	{
		displayName: 'Start',
		name: 'start',
		type: 'number',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['searchLeads'],
			},
		},
		default: 0,
		description: 'The starting index for pagination',
	},
	{
		displayName: 'Count',
		name: 'count',
		type: 'number',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['searchLeads'],
			},
		},
		default: 20,
		description: 'The number of results to return',
		typeOptions: {
			minValue: 1,
			maxValue: 100,
		},
	},
	{
		displayName: 'Keywords',
		name: 'keywords',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['searchLeads'],
			},
		},
		default: '',
		placeholder: 'software engineer',
		description: 'Keywords to search for in leads',
	},
	{
		displayName: 'Optimize',
		name: 'optimize',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['searchLeads'],
			},
		},
		default: false,
		description: 'Whether to optimize the search results',
	},
	{
		displayName: 'Additional Filters',
		name: 'additionalFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['searchLeads'],
			},
		},
		options: [
			{
				displayName: 'Current Companies',
				name: 'currentCompanies',
				type: 'string',
				default: '',
				placeholder: 'Google, Microsoft',
				description: 'Comma-separated list of current company names to filter by',
			},
			{
				displayName: 'Education',
				name: 'education',
				type: 'string',
				default: '',
				placeholder: 'Harvard, MIT',
				description: 'Comma-separated list of education institutions to filter by',
			},
			{
				displayName: 'Interests',
				name: 'interests',
				type: 'string',
				default: '',
				placeholder: 'AI, Machine Learning',
				description: 'Comma-separated list of interests to filter by',
			},
			{
				displayName: 'Labels',
				name: 'filterLabels',
				type: 'string',
				default: '',
				placeholder: 'label-ID-1, label-ID-2',
				description: 'Comma-separated list of label IDs to filter by',
			},
			{
				displayName: 'Languages',
				name: 'languages',
				type: 'string',
				default: '',
				placeholder: 'English, Spanish',
				description: 'Comma-separated list of languages to filter by',
			},
			{
				displayName: 'Lead Of',
				name: 'leadOf',
				type: 'string',
				default: '',
				placeholder: '1033744867, 1173158106',
				description: 'Comma-separated list of account IDs to filter leads by ownership',
			},
			{
				displayName: 'Locations',
				name: 'locations',
				type: 'string',
				default: '',
				placeholder: 'New York, London',
				description: 'Comma-separated list of locations to filter by',
			},
			{
				displayName: 'Origins',
				name: 'origins',
				type: 'string',
				default: '',
				placeholder: 'campaign-ID-1, campaign-ID-2',
				description: 'Comma-separated list of origin campaign IDs to filter by',
			},
			{
				displayName: 'Past Companies',
				name: 'pastCompanies',
				type: 'string',
				default: '',
				placeholder: 'Amazon, Meta',
				description: 'Comma-separated list of past company names to filter by',
			},
			{
				displayName: 'Skills',
				name: 'skills',
				type: 'string',
				default: '',
				placeholder: 'JavaScript, Python',
				description: 'Comma-separated list of skills to filter by',
			},
		],
	},
	{
		displayName: 'Additional Fields',
		name: 'journeyFilters',
		type: 'collection',
		placeholder: 'Add Field',
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['getLeadJourney'],
			},
		},
		default: {},
		options: [
			{
				displayName: 'Account ID',
				name: 'accountId',
				type: 'string',
				default: '',
				description: 'Only steps taken by this sending account',
				routing: {
					send: {
						type: 'query',
						property: 'account_id',
					},
				},
			},
			{
				displayName: 'Campaign ID',
				name: 'campaignId',
				type: 'string',
				default: '',
				description: 'Only this campaign',
				routing: {
					send: {
						type: 'query',
						property: 'campaign_id',
					},
				},
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 50,
				description: 'Max number of results to return',
				routing: {
					send: {
						type: 'query',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Offset',
				name: 'offset',
				type: 'number',
				default: 0,
				description: 'How many entries to skip',
				routing: {
					send: {
						type: 'query',
						property: 'offset',
					},
				},
			},
		],
	},
	{
		displayName: 'Facet',
		name: 'facetName',
		type: 'options',
		required: true,
		displayOptions: {
			show: {
				resource: ['lead'],
				operation: ['getLeadFacet'],
			},
		},
		options: [
			{ name: 'Current Companies', value: 'current_companies' },
			{ name: 'Interests', value: 'interests' },
			{ name: 'Labels', value: 'labels' },
			{ name: 'Languages', value: 'languages' },
			{ name: 'Lead Of', value: 'lead_of' },
			{ name: 'Locations', value: 'locations' },
			{ name: 'Origins', value: 'origins' },
			{ name: 'Past Companies', value: 'past_companies' },
			{ name: 'Skills', value: 'skills' },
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
				resource: ['lead'],
				operation: ['getLeadFacet', 'getLeadsCount'],
			},
		},
		default: '{}',
		description:
			'Search filters, for example {"keywords": "founder", "replied": true}. Leave {} to match everything. See Search Leads in the Aimfox API docs.',
	},
];
