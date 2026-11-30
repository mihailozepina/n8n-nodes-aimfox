import { INodeProperties } from 'n8n-workflow';
import { sendFile } from '../../multipart';

export const attachmentOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: 'uploadAttachment',
	displayOptions: {
		show: {
			resource: ['attachment'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'getAttachment',
			action: 'Get an attachment',
			description: 'Get an attachment with a fresh download URL',
			routing: {
				request: {
					method: 'GET',
					url: '=/attachments/{{$parameter["attachmentId"]}}',
				},
			},
		},
		{
			name: 'Upload',
			value: 'uploadAttachment',
			action: 'Upload an attachment',
			description:
				'Upload a file to use in assets and flow steps (attachments on message and InMail steps, voice on voice message steps). Up to 10 MB.',
			routing: {
				send: {
					preSend: [sendFile(() => [], false)],
				},
				request: {
					method: 'POST',
					url: '/attachments',
				},
			},
		},
	],
};
