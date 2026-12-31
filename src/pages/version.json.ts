// The id of the published build; open tabs compare it with their own (UpdateNotice.astro).
export const GET = () => Response.json({ version: __BUILD_ID__ });
