import { INodeProperties } from 'n8n-workflow';

export const listFields: INodeProperties[] = [
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'options',
		required: true,
		displayOptions: {
			show: {
				resource: ['list'],
				operation: [
					'addListCustomVariables',
					'createListSource',
					'deleteList',
					'getList',
					'getListCustomVariables',
					'getListLeadFacet',
					'getListLeadsCount',
					'getListSources',
					'searchListLeads',
					'updateList',
				],
			},
		},
		typeOptions: {
			loadOptions: {
				routing: {
					request: {
						method: 'GET',
						url: '/lists',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'lists',
								},
							},
							{
								type: 'setKeyValue',
								properties: {
									name: '={{$responseItem.name}}',
									value: '={{$responseItem.id}}',
								},
							},
						],
					},
				},
			},
		},
		default: '',
		description:
			'Select the list. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'List Name',
		name: 'listName',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['list'],
				operation: ['createList', 'updateList'],
			},
		},
		default: '',
		placeholder: 'Q4 Prospects',
		description: 'The name of the list',
	},
	{
		displayName: 'Custom Variables (JSON)',
		name: 'customVariables',
		type: 'json',
		required: true,
		displayOptions: {
			show: {
				resource: ['list'],
				operation: ['addListCustomVariables'],
			},
		},
		default:
			'[\n  {\n    "target_urn": "ACoAACLJ24MBzmiDMnvfLfdTJgMutVzE2bTVppk",\n    "variables": { "company": "Brightlane" }\n  }\n]',
		description: 'One entry per lead: its LinkedIn URN and the variables to set',
	},
	{
		displayName: 'Source (JSON)',
		name: 'source',
		type: 'json',
		required: true,
		displayOptions: {
			show: {
				resource: ['list'],
				operation: ['createListSource'],
			},
		},
		default:
			'{\n  "type": "list",\n  "settings": {\n    "identifiers": ["marta-kowalczyk"]\n  }\n}',
		description:
			'The source: type (search, post, event, group, list, crm, drip or navigator), settings, and for most types the collecting account as miner. See Create List Source in the Aimfox API docs.',
	},
	{
		displayName: 'Facet',
		name: 'facetName',
		type: 'options',
		required: true,
		displayOptions: {
			show: {
				resource: ['list'],
				operation: ['getListLeadFacet'],
			},
		},
		options: [
			{ name: 'Blacklisted', value: 'blacklisted' },
			{ name: 'Blacklisted by Person', value: 'blacklisted_by_person' },
			{ name: 'Blacklisted Company URNs', value: 'blacklisted_company_urns' },
			{ name: 'Current Companies', value: 'current_companies' },
			{ name: 'Direct', value: 'direct' },
			{ name: 'Languages', value: 'languages' },
			{ name: 'Locations', value: 'locations' },
			{ name: 'Past Companies', value: 'past_companies' },
			{ name: 'Premium', value: 'premium' },
			{ name: 'Removed', value: 'removed' },
			{ name: 'Schools', value: 'schools' },
			{ name: 'Source IDs', value: 'source_ids' },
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
				resource: ['list'],
				operation: ['getListLeadFacet', 'getListLeadsCount', 'searchListLeads'],
			},
		},
		default: '{}',
		description:
			'Search filters, for example {"keyword": "founder", "removed": false}. Leave {} for all leads. See Search List Leads in the Aimfox API docs.',
	},
];
