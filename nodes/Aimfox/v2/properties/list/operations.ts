import { INodeProperties } from 'n8n-workflow';

const FILTERS =
	'={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}';

export const listOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: 'listLists',
	displayOptions: {
		show: {
			resource: ['list'],
		},
	},
	options: [
		{
			name: 'Add Custom Variables',
			value: 'addListCustomVariables',
			action: 'Add custom variables to a list',
			description: "Set custom variables on the list's leads, by URN",
			routing: {
				request: {
					method: 'POST',
					url: '=/lists/{{$parameter["listId"]}}/custom-variables',
					body: {
						custom_variables:
							'={{ (v => typeof v === "string" ? JSON.parse(v || "[]") : v)($parameter["customVariables"]) }}',
					},
				},
			},
		},
		{
			name: 'Create',
			value: 'createList',
			action: 'Create a list',
			description: 'Create an empty list',
			routing: {
				request: {
					method: 'POST',
					url: '/lists',
					body: {
						name: '={{$parameter["listName"]}}',
					},
				},
			},
		},
		{
			name: 'Create Source',
			value: 'createListSource',
			action: 'Create a list source',
			description:
				'Add a source to a list. It starts collecting the matching LinkedIn profiles into the list right away.',
			routing: {
				request: {
					method: 'POST',
					url: '=/lists/{{$parameter["listId"]}}/source',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : v)($parameter["source"]) }}',
				},
			},
		},
		{
			name: 'Delete',
			value: 'deleteList',
			action: 'Delete a list',
			description: 'Delete a list',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/lists/{{$parameter["listId"]}}',
				},
			},
		},
		{
			name: 'Get',
			value: 'getList',
			action: 'Get a list',
			description: 'Get a list by ID',
			routing: {
				request: {
					method: 'GET',
					url: '=/lists/{{$parameter["listId"]}}',
				},
			},
		},
		{
			name: 'Get Custom Variables',
			value: 'getListCustomVariables',
			action: 'Get the custom variables of a list',
			description: 'Get the custom variable keys of a list and the values stored for each lead',
			routing: {
				request: {
					method: 'GET',
					url: '=/lists/{{$parameter["listId"]}}/custom-variables',
				},
			},
		},
		{
			name: 'Get Lead Facet',
			value: 'getListLeadFacet',
			action: 'Get a list lead facet',
			description: "Get the values of one filter among the list's leads, with a count for each",
			routing: {
				request: {
					method: 'POST',
					url: '=/lists/{{$parameter["listId"]}}/leads:search/facets/{{$parameter["facetName"]}}',
					body: FILTERS,
				},
			},
		},
		{
			name: 'Get Leads Count',
			value: 'getListLeadsCount',
			action: 'Count the leads in a list',
			description: 'Count the leads in a list that match the filters',
			routing: {
				request: {
					method: 'POST',
					url: '=/lists/{{$parameter["listId"]}}/leads:search/total',
					body: FILTERS,
				},
			},
		},
		{
			name: 'Get Sources',
			value: 'getListSources',
			action: 'Get the sources of a list',
			description: 'Get the sources of a list and how far each has collected',
			routing: {
				request: {
					method: 'GET',
					url: '=/lists/{{$parameter["listId"]}}/source',
				},
			},
		},
		{
			name: 'List',
			value: 'listLists',
			action: 'List lists',
			description: 'List the lists in the workspace',
			routing: {
				request: {
					method: 'GET',
					url: '/lists',
				},
			},
		},
		{
			name: 'Search Leads',
			value: 'searchListLeads',
			action: 'Search the leads of a list',
			description: 'Search the leads of a list',
			routing: {
				request: {
					method: 'POST',
					url: '=/lists/{{$parameter["listId"]}}/leads:search',
					body: FILTERS,
				},
			},
		},
		{
			name: 'Update',
			value: 'updateList',
			action: 'Rename a list',
			description: 'Rename a list',
			routing: {
				request: {
					method: 'PATCH',
					url: '=/lists/{{$parameter["listId"]}}',
					body: {
						name: '={{$parameter["listName"]}}',
					},
				},
			},
		},
	],
};
