import { INodeProperties } from 'n8n-workflow';

export const attachmentFields: INodeProperties[] = [
	{
		displayName: 'Attachment ID',
		name: 'attachmentId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['attachment'],
				operation: ['getAttachment'],
			},
		},
		default: '',
		placeholder: '7e4b2d9f-3a1c-4f6e-8b5d-9c2a1e7f3b48',
		description: 'The ID returned by Upload',
	},
];

/** Binary input for every operation that sends a file (attachments, voice notes, message files). */
export const fileFields = (resource: string, operations: string[]): INodeProperties[] => [
	{
		displayName: 'Input Binary Field',
		name: 'binaryPropertyName',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: [resource],
				operation: operations,
			},
		},
		default: 'data',
		hint: 'The name of the input binary field containing the file',
		description: 'The binary property of the incoming item that holds the file',
	},
	{
		displayName: 'File Name',
		name: 'fileName',
		type: 'string',
		displayOptions: {
			show: {
				resource: [resource],
				operation: operations,
			},
		},
		default: '',
		placeholder: 'report.pdf',
		description: "File name with extension. Leave empty to use the binary file's own name.",
	},
];
