import { IExecuteSingleFunctions, IHttpRequestOptions } from 'n8n-workflow';

// The Buffer type n8n hands out, without needing Node's type definitions here
type Bytes = Awaited<ReturnType<IExecuteSingleFunctions['helpers']['getBinaryDataBuffer']>>;
const NodeBuffer = (globalThis as any).Buffer as {
	from(text: string): Bytes;
	concat(list: Bytes[]): Bytes;
};

type Part =
	| { name: string; value: string }
	| { name: string; fileName: string; contentType: string; data: Bytes };

/** Builds a multipart/form-data body as a Buffer, so the node needs no runtime dependency. */
export function buildMultipart(parts: Part[], boundary: string): Bytes {
	const chunks: Bytes[] = [];
	for (const part of parts) {
		if ('data' in part) {
			const fileName = part.fileName.replace(/"/g, '');
			chunks.push(
				NodeBuffer.from(
					`--${boundary}\r\nContent-Disposition: form-data; name="${part.name}"; filename="${fileName}"\r\nContent-Type: ${part.contentType}\r\n\r\n`,
				),
				part.data,
				NodeBuffer.from('\r\n'),
			);
		} else {
			chunks.push(
				NodeBuffer.from(
					`--${boundary}\r\nContent-Disposition: form-data; name="${part.name}"\r\n\r\n${part.value}\r\n`,
				),
			);
		}
	}
	chunks.push(NodeBuffer.from(`--${boundary}--\r\n`));
	return NodeBuffer.concat(chunks);
}

/**
 * preSend for routes that take a file: sends the item's binary property as `file`,
 * plus `file_name` and any extra text fields, as multipart/form-data.
 */
export function sendFile(
	// Extra text fields as [name, value] pairs
	extraFields: (ctx: IExecuteSingleFunctions) => Array<[string, string]> = () => [],
	withFileName = true,
) {
	return async function (
		this: IExecuteSingleFunctions,
		requestOptions: IHttpRequestOptions,
	): Promise<IHttpRequestOptions> {
		const property = this.getNodeParameter('binaryPropertyName', 'data') as string;
		const binary = this.helpers.assertBinaryData(property);
		const data = await this.helpers.getBinaryDataBuffer(property);
		const fileName = (this.getNodeParameter('fileName', '') as string) || binary.fileName || 'file';
		const boundary = `----aimfox${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
		const parts: Part[] = [
			{ name: 'file', fileName, contentType: binary.mimeType || 'application/octet-stream', data },
		];
		if (withFileName) parts.push({ name: 'file_name', value: fileName });
		for (const [name, value] of extraFields(this)) parts.push({ name, value });

		requestOptions.body = buildMultipart(parts, boundary);
		requestOptions.headers = {
			...(requestOptions.headers || {}),
			'Content-Type': `multipart/form-data; boundary=${boundary}`,
		};
		return requestOptions;
	};
}
