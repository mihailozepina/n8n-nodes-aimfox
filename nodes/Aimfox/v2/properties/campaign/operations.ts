import { INodeProperties } from 'n8n-workflow';

export const campaignOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: 'listCampaigns',
	displayOptions: {
		show: {
			resource: ['campaign'],
		},
	},
	options: [
		{
			name: 'Add Account to Campaign',
			value: 'addAccountToCampaign',
			action: 'Add an account to a campaign',
			description: 'Add a LinkedIn account to the campaign, so it sends for it too',
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/accounts',
					body: {
						account_id: '={{Number($parameter["campaignAccountId"])}}',
					},
				},
			},
		},
		{
			name: 'Add Profile to Campaign',
			value: 'addProfileToCampaign',
			action: 'Add profile to campaign',
			description: 'Add profile to the selected campaign',
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets',
					headers: {},
					body: {
						type: 'profile_url',
						profiles: [
							{
								profile_url: '={{$parameter["profileUrl"]}}',
								custom_variables: {},
							},
						],
					},
				},
			},
		},
		{
			name: 'Add Profile to Campaign with Custom Variables',
			value: 'addProfileToCampaignWithCustomVariables',
			action: 'Add profile to campaign with custom variables',
			description: 'Add profile to the selected campaign with custom variables',
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets',
					headers: {},
					body: {
						type: 'profile_url',
						profiles: [
							{
								profile_url: '={{$parameter["profileUrl"]}}',
								custom_variables: '={{JSON.parse($parameter["customVariables"])}}',
							},
						],
					},
				},
			},
		},
		{
			name: 'Create Campaign',
			value: 'createCampaign',
			action: 'Create a campaign',
			description:
				'Create a new Aimfox campaign. Give it a flow (Flow → Save Flow) before starting it.',
			routing: {
				request: {
					method: 'POST',
					url: '/campaigns',
					headers: {},
					body: {
						name: '={{$parameter["campaignName"]}}',
						account_ids: '={{$parameter["accountIds"].split(",").map(id => id.trim())}}',
					},
				},
			},
		},
		{
			name: 'Delete Campaign',
			value: 'deleteCampaign',
			action: 'Delete a campaign',
			description: 'Delete a campaign',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/campaigns/{{$parameter["campaignId"]}}',
				},
			},
		},
		{
			name: 'Export Targets',
			value: 'exportCampaignTargets',
			action: 'Export campaign targets',
			description: 'Export the targets that match the filters; returns a download URL',
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets:export',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'Get Campaign',
			value: 'getCampaign',
			action: 'Get a campaign',
			description: 'Get a specific campaign by ID',
			routing: {
				request: {
					method: 'GET',
					url: '=/campaigns/{{$parameter["campaignId"]}}',
					headers: {},
				},
			},
		},
		{
			name: 'Get Campaign Metrics',
			value: 'getCampaignMetrics',
			action: 'Get campaign metrics',
			description:
				"Get a campaign's results: views, connections, messages, InMails, replies and more",
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/metrics',
					headers: {},
					body: {},
				},
			},
		},
		{
			name: 'Get Target Facet',
			value: 'getCampaignTargetFacet',
			action: 'Get a campaign target facet',
			description:
				"Get the values of one filter among the campaign's targets, with a count for each",
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets:search/facets/{{$parameter["facetName"]}}',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'Get Targets Count',
			value: 'getCampaignTargetsCount',
			action: 'Count campaign targets',
			description: "Count the campaign's targets that match the filters",
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets:search/total',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'List Campaigns',
			value: 'listCampaigns',
			action: 'List campaigns',
			description: 'List all campaigns in the workspace',
			routing: {
				request: {
					method: 'POST',
					url: '/campaigns:search',
					headers: {},
					body: {},
				},
			},
		},
		{
			name: 'List Cancelled Targets',
			value: 'listCancelledCampaignTargets',
			action: 'List cancelled campaign targets',
			description: "List the campaign's cancelled targets and why they were cancelled",
			routing: {
				request: {
					method: 'GET',
					url: '=/campaigns/{{$parameter["campaignId"]}}/cancelled',
				},
			},
		},
		{
			name: 'Pause',
			value: 'pauseCampaign',
			action: 'Pause a campaign',
			description: 'Pause a running campaign',
			routing: {
				request: {
					method: 'PATCH',
					url: '=/campaigns/{{$parameter["campaignId"]}}',
					headers: {},
					body: {
						state: 'PAUSED',
					},
				},
			},
		},
		{
			name: 'Remove Account From Campaign',
			value: 'removeAccountFromCampaign',
			action: 'Remove an account from a campaign',
			description:
				'Take a LinkedIn account off the campaign; its targets in the campaign are cancelled',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/campaigns/{{$parameter["campaignId"]}}/accounts/{{$parameter["campaignAccountId"]}}',
				},
			},
		},
		{
			name: 'Remove Profile From Campaign',
			value: 'removeProfileFromCampaign',
			action: 'Remove profile from campaign',
			description: 'Remove a profile from the selected campaign by its public identifier',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets/{{$parameter["publicIdentifier"]}}',
					headers: {},
				},
			},
		},
		{
			name: 'Remove Profiles From Campaign by URN',
			value: 'removeProfilesByUrn',
			action: 'Remove profiles from campaign by URN',
			description: 'Remove one or more profiles from the selected campaign by their LinkedIn URNs',
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets:delete',
					headers: {},
					body: {
						urns: '={{$parameter["profileUrns"].split(",").map(urn => urn.trim())}}',
					},
				},
			},
		},
		{
			name: 'Search Targets',
			value: 'searchCampaignTargets',
			action: 'Search campaign targets',
			description: "Search the campaign's targets",
			routing: {
				request: {
					method: 'POST',
					url: '=/campaigns/{{$parameter["campaignId"]}}/targets:search',
					body: '={{ (v => typeof v === "string" ? JSON.parse(v || "{}") : (v || {}))($parameter["filters"]) }}',
				},
			},
		},
		{
			name: 'Start or Resume',
			value: 'resumeCampaign',
			action: 'Start or resume a campaign',
			description: 'Start a new campaign or resume a paused one. The campaign needs a flow.',
			routing: {
				request: {
					method: 'PATCH',
					url: '=/campaigns/{{$parameter["campaignId"]}}',
					headers: {},
					body: {
						state: 'ACTIVE',
					},
				},
			},
		},
	],
};
