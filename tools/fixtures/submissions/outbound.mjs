// Injected into a temporary copy of the packaged Function for local browser tests.
import {githubFixture} from "./github.mjs";
export const fetch = githubFixture({REPO_ID:1}).send;
