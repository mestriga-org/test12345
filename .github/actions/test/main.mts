const [
	{ default: process },
	{ EOL }
] = await Promise.all([
	// @ts-expect-error 2591
	import('node:process'),
	// @ts-expect-error 2591
	import('node:os')
])
if (Object.hasOwn(process.env, 'INPUT_OI')) {
	throw new Error()
}
