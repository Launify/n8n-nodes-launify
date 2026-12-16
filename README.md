# n8n-nodes-launify

This is an n8n community node for [Launify.com](https://launify.com).

Launify provides autocomplete and validation services for addresses, phone numbers, emails, and companies.

## Prerequisites

You need to have n8n installed.

## Installation

In n8n open **Settings > Community nodes**, choose **Install** and enter:

```
@launify/n8n-nodes-launify
```

## Usage

1.  **Credentials**: Create a *Launify API* credential with your API key from [Launify.com](https://launify.com) and the **Referer Domain**, which is the domain of your Launify project. The key only works together with this domain. n8n checks both when you save the credential.
2.  **Resources**:
    - **Address**: Autocomplete addresses and find the nearest addresses to coordinates.
    - **Phone**: Validate phone numbers.
    - **Email**: Validate email addresses.
    - **Company**: Search for companies by name, identification number or VAT number. Covers 8 countries with data from official business registers: Czechia, Slovakia, France, Estonia, Latvia, Finland, Norway and Slovenia.

When a search finds nothing, the node returns no items. Turn on **Always Output Data** in the node settings if the workflow should continue anyway.

## Development

```
npm install
npm run build
```

## Support

For issues with the API, contact Launify support.
For issues with this node, please open an issue on the GitHub repository.
