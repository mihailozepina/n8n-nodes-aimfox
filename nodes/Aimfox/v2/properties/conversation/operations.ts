import { INodeProperties } from 'n8n-workflow';
import { sendFile } from '../../multipart';

export const conversationOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['conversation'],
		},
	},
	options: [
		{
			name: 'Delete Message',
			value: 'deleteMessage',
			action: 'Delete a message',
			description: 'Delete a message you sent',
			routing: {
				request: {
					method: 'DELETE',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}/messages/{{$parameter["messageUrn"]}}',
				},
			},
		},
		{
			name: 'Edit Message',
			value: 'editMessage',
			action: 'Edit a message',
			description: 'Change the text of a message you sent in the last hour',
			routing: {
				request: {
					method: 'PATCH',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}/messages/{{$parameter["messageUrn"]}}',
					body: {
						message: '={{$parameter["conversationMessage"]}}',
					},
				},
			},
		},
		{
			name: 'Get Conversation',
			value: 'getConversation',
			action: 'Get conversation',
			description: 'Get a specific conversation by URN',
			routing: {
				request: {
					method: 'GET',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}',
					headers: {},
				},
			},
		},
		{
			name: 'Get Lead Conversation',
			value: 'getLeadConversation',
			action: 'Get lead conversation',
			description: 'Get a specific lead conversation URN',
			routing: {
				request: {
					method: 'GET',
					url: '=/accounts/{{$parameter["accountId"]}}/leads/{{$parameter["leadId"]}}/conversation',
					headers: {},
				},
			},
		},
		{
			name: 'List Conversations',
			value: 'listConversations',
			action: 'List conversations',
			description: 'List all conversations for the selected workspace',
			routing: {
				request: {
					method: 'POST',
					url: '/conversations',
					headers: {},
					body: {},
				},
			},
		},
		{
			name: 'Mark Conversation As Read',
			value: 'markConversationAsRead',
			action: 'Mark conversation as read',
			description: 'Mark an existing conversation as read',
			routing: {
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}/mark-as-read',
					headers: {},
				},
			},
		},
		{
			name: 'React to Message',
			value: 'reactToMessage',
			action: 'React to a message',
			description: 'Add or remove an emoji reaction on a message',
			routing: {
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}/messages/{{$parameter["messageUrn"]}}/react',
					body: {
						emoji: '={{$parameter["emoji"]}}',
						unreact: '={{$parameter["unreact"]}}',
					},
				},
			},
		},
		{
			name: 'Send Message To Conversation',
			value: 'sendMessageToConversation',
			action: 'Send message to conversation',
			description: 'Send a message to an existing conversation',
			routing: {
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}',
					headers: {},
					body: {
						message: '={{$parameter["conversationMessage"]}}',
					},
				},
			},
		},
		{
			name: 'Send Voice Note to Conversation',
			value: 'sendVoiceNoteToConversation',
			action: 'Send a voice note to a conversation',
			description:
				'Send an audio file as a voice note in an existing conversation. Not available in Sales Navigator conversations.',
			routing: {
				send: {
					preSend: [sendFile(() => [], true)],
				},
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/{{$parameter["conversationUrn"]}}/send-audio',
				},
			},
		},
		{
			name: 'Start Conversation',
			value: 'startConversation',
			action: 'Start conversation',
			description: 'Start a new conversation with the lead',
			routing: {
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations',
					headers: {},
					body: {
						message: '={{$parameter["conversationMessage"]}}',
						recipients: ['={{$parameter["leadId"]}}'],
					},
				},
			},
		},
		{
			name: 'Start Conversation With Voice Note',
			value: 'startConversationWithVoiceNote',
			action: 'Start a conversation with a voice note',
			description: 'Start a conversation with a lead and send an audio file as the first message',
			routing: {
				send: {
					preSend: [
						sendFile((ctx) => [['recipients', String(ctx.getNodeParameter('leadId'))]], true),
					],
				},
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/send-audio',
				},
			},
		},
		{
			name: 'Upload File',
			value: 'uploadFile',
			action: 'Upload a file for a message',
			description:
				'Upload a file and get a single-use file_identifier to send with your next message',
			routing: {
				send: {
					preSend: [sendFile(() => [], true)],
				},
				request: {
					method: 'POST',
					url: '=/accounts/{{$parameter["accountId"]}}/conversations/upload-file',
				},
			},
		},
	],
	default: 'listConversations',
};
