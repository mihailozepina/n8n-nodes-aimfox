import { INodeProperties } from 'n8n-workflow';
import { fileFields } from '../attachment/fields';

export const conversationFields: INodeProperties[] = [
	{
		displayName: 'Conversation URN',
		name: 'conversationUrn',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: [
					'getConversation',
					'sendMessageToConversation',
					'markConversationAsRead',
					'deleteMessage',
					'editMessage',
					'reactToMessage',
					'sendVoiceNoteToConversation',
				],
			},
		},
		default: '',
		placeholder:
			'2-MTczMTgzNzQyMTM4OGI1NzMzNC0wMDMmNDU5NGMxYzgtZGIyMi00Yzc4LWFjNTYtOWIyNDdmMzI4MmQwXzAxMg==',
		description: 'The URN of the conversation to retrieve',
		required: true,
	},
	{
		displayName: 'Account ID',
		name: 'accountId',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: [
					'getConversation',
					'getLeadConversation',
					'startConversation',
					'sendMessageToConversation',
					'markConversationAsRead',
					'deleteMessage',
					'editMessage',
					'reactToMessage',
					'sendVoiceNoteToConversation',
					'startConversationWithVoiceNote',
					'uploadFile',
				],
			},
		},
		default: '',
		placeholder: '987654321',
		description: 'The LinkedIn ID of the account to retrieve the conversation for',
		required: true,
	},
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: ['getLeadConversation', 'startConversation', 'startConversationWithVoiceNote'],
			},
		},
		default: '',
		placeholder: '123123123',
		description: 'The LinkedIn ID of the lead the conversation was with',
		required: true,
	},
	{
		displayName: 'Conversation Message',
		name: 'conversationMessage',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: ['startConversation', 'sendMessageToConversation', 'editMessage'],
			},
		},
		default: '',
		placeholder: 'Hello! How are you?',
		description: 'The message to send in the conversation',
		required: true,
	},
	{
		displayName: 'Message URN',
		name: 'messageUrn',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: ['deleteMessage', 'editMessage', 'reactToMessage'],
			},
		},
		default: '',
		placeholder: '2-MTczMTgzNzQyMTM4OGI1NzMzNC0wMDMm...',
		description: "The URN of the message, as in the conversation's messages",
	},
	{
		displayName: 'Emoji',
		name: 'emoji',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: ['reactToMessage'],
			},
		},
		default: '',
		placeholder: '👍',
		description: 'The emoji to react with',
	},
	{
		displayName: 'Remove Reaction',
		name: 'unreact',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['conversation'],
				operation: ['reactToMessage'],
			},
		},
		default: false,
		description: 'Whether to remove this reaction instead of adding it',
	},
	...fileFields('conversation', [
		'sendVoiceNoteToConversation',
		'startConversationWithVoiceNote',
		'uploadFile',
	]),
];
