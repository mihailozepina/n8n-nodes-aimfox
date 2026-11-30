import { INodeProperties } from 'n8n-workflow';

export const accountFields: INodeProperties[] = [
	{
		displayName: 'Account ID',
		name: 'accountId',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['getAccountLimits', 'setAccountLimits', 'getAccount'],
			},
		},
		default: '',
		placeholder: '123456789',
		description: 'The ID of the account',
		required: true,
	},
	{
		displayName: 'Connect Limit',
		name: 'connectLimit',
		type: 'number',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['setAccountLimits'],
			},
		},
		default: 100,
		description: 'Weekly connection request limit (min: 1, max: 1000, recommended: 50-200)',
		required: true,
		typeOptions: {
			minValue: 1,
			maxValue: 1000,
		},
	},
	{
		displayName: 'InMail Limit',
		name: 'inmailLimit',
		type: 'number',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['setAccountLimits'],
			},
		},
		default: 100,
		description: 'Weekly InMail limit (min: 1, max: 1000, recommended: 50-200)',
		required: true,
		typeOptions: {
			minValue: 1,
			maxValue: 1000,
		},
	},
	{
		displayName: 'Warm-Up',
		name: 'warmup',
		type: 'collection',
		placeholder: 'Add Warm-Up Setting',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['setAccountLimits'],
			},
		},
		default: {},
		description:
			'Ramp the limits up gradually. While enabled, the limits start at the starting values and rise towards the limits above by 100 every 4 weeks (Low), 2 weeks (Medium) or week (High). Sending any warm-up setting restarts the ramp.',
		options: [
			{
				displayName: 'Enabled',
				name: 'enabled',
				type: 'boolean',
				default: true,
				routing: {
					send: {
						type: 'body',
						property: 'warmup.enabled',
					},
				},
			},
			{
				displayName: 'Starting Connect Limit',
				name: 'connect',
				type: 'number',
				default: 1,
				typeOptions: {
					minValue: 1,
					maxValue: 1000,
				},
				routing: {
					send: {
						type: 'body',
						property: 'warmup.connect',
					},
				},
			},
			{
				displayName: 'Starting InMail Limit',
				name: 'inmail',
				type: 'number',
				default: 1,
				typeOptions: {
					minValue: 1,
					maxValue: 1000,
				},
				routing: {
					send: {
						type: 'body',
						property: 'warmup.inmail',
					},
				},
			},
			{
				displayName: 'Speed',
				name: 'speed',
				type: 'options',
				options: [
					{ name: 'Low', value: 'LOW' },
					{ name: 'Medium', value: 'MEDIUM' },
					{ name: 'High', value: 'HIGH' },
				],
				default: 'MEDIUM',
				routing: {
					send: {
						type: 'body',
						property: 'warmup.speed',
					},
				},
			},
		],
	},
	{
		displayName: 'Account IDs',
		name: 'accountIds',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['listInteractions'],
			},
		},
		default: '',
		placeholder: '885983605, 123456789',
		description:
			"Comma-separated account IDs to count. Leave empty for all of the workspace's accounts.",
	},
	{
		displayName: 'Options',
		name: 'interactionOptions',
		type: 'collection',
		placeholder: 'Add Option',
		displayOptions: {
			show: {
				resource: ['account'],
				operation: ['listInteractions'],
			},
		},
		default: {},
		options: [
			{
				displayName: 'Bucket',
				name: 'bucket',
				type: 'options',
				options: [
					{ name: '1 Day', value: '1 day' },
					{ name: '1 Hour', value: '1 hour' },
					{ name: '1 Week', value: '1 week' },
					{ name: '12 Hours', value: '12 hours' },
					{ name: '15 Minutes', value: '15 minutes' },
					{ name: '2 Hours', value: '2 hours' },
					{ name: '30 Minutes', value: '30 minutes' },
				],
				default: '1 hour',
				description: 'How the interactions are grouped',
				routing: { send: { type: 'query', property: 'bucket' } },
			},
			{
				displayName: 'Campaign ID',
				name: 'campaignId',
				type: 'string',
				default: '',
				description: 'Only interactions from this campaign',
				routing: { send: { type: 'query', property: 'campaign_id' } },
			},
			{
				displayName: 'From',
				name: 'from',
				type: 'dateTime',
				default: '',
				description: 'Start of the range. Defaults to 24 hours ago.',
				routing: {
					send: { type: 'query', property: 'from', value: '={{ new Date($value).getTime() }}' },
				},
			},
			{
				displayName: 'To',
				name: 'to',
				type: 'dateTime',
				default: '',
				description: 'End of the range. Defaults to now.',
				routing: {
					send: { type: 'query', property: 'to', value: '={{ new Date($value).getTime() }}' },
				},
			},
		],
	},
];
