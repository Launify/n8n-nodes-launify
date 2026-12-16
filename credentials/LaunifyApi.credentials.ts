import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LaunifyApi implements ICredentialType {
	name = 'launifyApi';
	displayName = 'Launify API';
	documentationUrl = 'https://launify.docs.apiary.io/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Your Launify API Key',
			required: true,
		},
		{
			displayName: 'Referer Domain',
			name: 'referer',
			type: 'string',
			default: '',
			placeholder: 'your-domain.com',
			description: 'The domain of your Launify project. The API key only works together with this domain.',
			required: true,
		},
	];

	// The API checks the key together with the domain from the Referer header
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				apiKey: '={{$credentials.apiKey.trim()}}',
			},
			headers: {
				Referer: '={{$credentials.referer.includes("://") ? $credentials.referer.trim() : "https://" + $credentials.referer.trim()}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://addresses.service.launify.com',
			url: '/address_whisper',
			qs: { s: 'Praha', country: 'CZ' },
		},
	};
}
