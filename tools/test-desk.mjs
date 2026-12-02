import assert from "node:assert/strict";
import test from "node:test";
import {base64url, digest, signClaim} from "../submissions/auth.mjs";
import {dispatch} from "../submissions/endpoint.mjs";

const env = {
  ORIGIN: "https://qedcodex.org",
  COOKIE_KEY: base64url(crypto.getRandomValues(new Uint8Array(32))),
  DESK_BACKEND_URL: "https://desk.internal.example",
  DESK_ORIGIN_SECRET: "secret-origin-token",
};

const samplePack = {
  lease_id: "lease-001",
  package: "riemann-hypothesis",
  module: "Formalism.RealPlaceAnalysis.StatementE",
  module_path: "src/Formalism/RealPlaceAnalysis/StatementE.lean",
  source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005",
  lean_version: "v4.33.1",
  mathlib_commit: "0df444a360ea",
  declarations: ["Formalism.RealPlaceAnalysis.StatementE.mainThm"],
  declarations_txt: "D1. Formalism.RealPlaceAnalysis.StatementE.mainThm (theorem)\n",
  context_txt: "",
  source_txt: "theorem mainThm : True := trivial\n",
};

const validProse = (
  "# Setting\n\n" +
  "We work over the real place of a global number field with standard archimedean norm conventions.\n\n" +
  "## D1. Main archimedean bound\n\n" +
  "The theorem `Formalism.RealPlaceAnalysis.StatementE.mainThm` establishes the archimedean estimate " +
  "needed at the real place for the normalized test function family $\\Phi_s$, showing that the local " +
  "integral converges absolutely for $\\operatorname{Re}(s) > 1/2$ and satisfies the stated positivity identity " +
  "under all admissible smooth compactly supported perturbations on $\\mathbb{R}_{>0}$.\n"
);

function deskReq(path, body, ip = "203.0.113.10", method = "POST", contentType = "application/json") {
  return new Request(env.ORIGIN + path, {
    method,
    headers: {
      "CF-Connecting-IP": ip,
      "Content-Type": contentType,
    },
    body: body === null ? null : (typeof body === "string" ? body : JSON.stringify(body)),
  });
}

test("rejects GET on /desk/next and placeholder informalizer_model strings at $0", async () => {
  const getRes = await dispatch(new Request(env.ORIGIN + "/desk/next", {method: "GET"}), env);
  assert.equal(getRes.status, 405);

  for (const badModel of ["", "ai", "llm", "unknown", "claude", "gpt", "assistant", "bad space model"]) {
    let backendCalled = false;
    const res = await dispatch(deskReq("/desk/next", {informalizer_model: badModel}), env, async () => {
      backendCalled = true;
      return Response.json(samplePack);
    });
    assert.equal(res.status, 400, `expected 400 for ${badModel}`);
    assert.equal(backendCalled, false);
  }
});

test("issues IP-bound lease_token on /desk/next and enforces 15s floor, IP match, fences, and declarations on /desk/submit", async () => {
  const leaseRes = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5", contributor: "dial481"}),
    env,
    async (url, opts) => {
      assert.equal(url, "https://desk.internal.example/internal/lease");
      assert.equal(opts.headers.Authorization, "Bearer secret-origin-token");
      return Response.json(samplePack);
    }
  );
  assert.equal(leaseRes.status, 200);
  const leased = await leaseRes.json();
  assert.equal(typeof leased.lease_token, "string");
  assert.equal(leased.module, samplePack.module);

  // Immediate submit (< 15s) -> 429 without calling backend
  let submitCalls = 0;
  const fastRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: leased.lease_token,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }),
    env,
    async () => {
      submitCalls++;
      return Response.json({submission_id: "sub-1"}, {status: 202});
    }
  );
  assert.equal(fastRes.status, 429);
  assert.equal(submitCalls, 0);

  // Mint a backdated lease (iat = now - 20s) for the remaining checks
  const ipHash = await digest("desk-ip:203.0.113.10");
  const maturedToken = await signClaim(env, "desk-lease", {
    jti: "lease-002",
    ip: ipHash,
    pkg: samplePack.package,
    mod: samplePack.module,
    pin: samplePack.source_commit,
    decls: samplePack.declarations,
    iat: Math.floor(Date.now() / 1000) - 20,
  }, 3600);

  // Wrong IP -> 403
  const wrongIpRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedToken,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }, "198.51.100.77"),
    env,
    async () => {
      submitCalls++;
      return Response.json({});
    }
  );
  assert.equal(wrongIpRes.status, 403);
  assert.equal(submitCalls, 0);

  // Code fence -> 400
  const fenceRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedToken,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse + "\n```lean\ndef x := 1\n```\n",
    }),
    env,
    async () => {
      submitCalls++;
      return Response.json({});
    }
  );
  assert.equal(fenceRes.status, 400);
  assert.equal(submitCalls, 0);

  // Missing backticked declaration -> 400
  const missingDeclRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedToken,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse.replaceAll("`Formalism.RealPlaceAnalysis.StatementE.mainThm`", "mainThm"),
    }),
    env,
    async () => {
      submitCalls++;
      return Response.json({});
    }
  );
  assert.equal(missingDeclRes.status, 400);
  assert.equal(submitCalls, 0);

  // Valid matured submission -> 202 forwarded cleanly
  const okRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedToken,
      informalizer_model: "claude-opus-5-5",
      contributor: "dial481",
      agent_harness: "fixture-harness",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }),
    env,
    async (url, opts) => {
      submitCalls++;
      assert.equal(url, "https://desk.internal.example/internal/submit");
      const sent = JSON.parse(opts.body);
      assert.equal(sent.lease_id, "lease-002");
      assert.equal(sent.informalizer_model, "claude-opus-5-5");
      assert.equal(sent.contributor, "dial481");
      return Response.json({submission_id: "sub-002", status: "queued", queue_depth: 1}, {status: 202});
    }
  );
  assert.equal(okRes.status, 202);
  assert.equal(submitCalls, 1);
  const okJson = await okRes.json();
  assert.equal(okJson.submission_id, "sub-002");
});

test("rejects malformed UTF-8 on /desk/next with 400 and keeps lease_token under 4,096 chars on 250-declaration modules", async () => {
  const badUtf8Req = new Request(env.ORIGIN + "/desk/next", {
    method: "POST",
    headers: {
      "CF-Connecting-IP": "203.0.113.11",
      "Content-Type": "application/json",
    },
    body: new Uint8Array([0x7b, 0x22, 0xff, 0xfe, 0x22, 0x7d]),
  });
  const badRes = await dispatch(badUtf8Req, env);
  assert.equal(badRes.status, 400);

  const manyDecls = Array.from({length: 250}, (_, i) =>
    `Development.AbelianVarietyTheory.BlockTheory.DivisorBase.WeilTensorModels.longDeclarationIdentifier_${i}`
  );
  const largePack = {
    ...samplePack,
    lease_id: "lease-large-001",
    module: "Development.AbelianVarietyTheory.BlockTheory.DivisorBase.WeilTensorModels",
    declarations: manyDecls,
  };
  const leaseRes = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}),
    env,
    async () => Response.json(largePack)
  );
  assert.equal(leaseRes.status, 200);
  const leased = await leaseRes.json();
  assert.ok(leased.lease_token.length < 600, `expected compact lease_token, got ${leased.lease_token.length} chars`);

  // Backdate a matching compact token (decls: null) and verify /desk/submit accepts it and forwards to backend
  const ipHash = await digest("desk-ip:203.0.113.10");
  const dsha = await digest("desk-decls:" + JSON.stringify(manyDecls));
  const compactMatured = await signClaim(env, "desk-lease", {
    jti: "lease-large-001",
    ip: ipHash,
    pkg: largePack.package,
    mod: largePack.module,
    pin: largePack.source_commit,
    decls: null,
    dsha,
    iat: Math.floor(Date.now() / 1000) - 20,
  }, 3600);
  assert.ok(compactMatured.length < 600);

  let forwarded = false;
  const subRes = await dispatch(
    deskReq("/desk/submit", {
      lease_token: compactMatured,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }),
    env,
    async () => {
      forwarded = true;
      return Response.json({submission_id: "sub-large", status: "queued", queue_depth: 1}, {status: 202});
    }
  );
  assert.equal(subRes.status, 202);
  assert.equal(forwarded, true);
});
