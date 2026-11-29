import {dispatch} from "./endpoint.mjs";

export default {
  async fetch(request, env, context) {
    // _routes.json excludes static assets before this entry point.
    const response = await dispatch(request, env, fetch, context);
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("Referrer-Policy", "no-referrer");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Submission-Function", "1");
    return response;
  },
};
