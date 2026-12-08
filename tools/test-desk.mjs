import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {base64url, digest, signClaim} from "../submissions/auth.mjs";
import {bucketClientIp} from "../submissions/desk.mjs";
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

test("exposes GET /desk/status/<id> with UUIDv4 validation, route inclusion, and sanitized public fields", async () => {
  const routes = JSON.parse(readFileSync("site/_routes.json", "utf8"));
  for (const pattern of ["/desk/next", "/desk/submit", "/desk/status/*"]) {
    assert.ok(routes.include.includes(pattern), `missing ${pattern} in site/_routes.json`);
  }

  const validId = "8910a099-caae-44ea-ace6-f9ea42cc93bc";

  // 405 on non-GET without calling backend
  let backendCalls = 0;
  const postRes = await dispatch(
    deskReq(`/desk/status/${validId}`, {}, "203.0.113.10", "POST"),
    env,
    async () => {
      backendCalls++;
      return Response.json({});
    }
  );
  assert.equal(postRes.status, 405);
  assert.equal(backendCalls, 0);

  // 400 on bad UUIDs, empty segment, extra slash, or query string without calling backend
  const badPaths = [
    "/desk/status/",
    "/desk/status/not-a-uuid",
    `/desk/status/${validId.toUpperCase()}`,
    "/desk/status/8910a099-caae-14ea-ace6-f9ea42cc93bc", // UUIDv1, not v4
    "/desk/status/8910a099-caae-44ea-0ce6-f9ea42cc93bc", // invalid variant nibble
    `/desk/status/${validId}/extra`,
    `/desk/status/${validId}?wait=1`,
  ];
  for (const badPath of badPaths) {
    const res = await dispatch(new Request(env.ORIGIN + badPath, {method: "GET"}), env, async () => {
      backendCalls++;
      return Response.json({});
    });
    assert.equal(res.status, 400, `expected 400 for ${badPath}`);
  }
  assert.equal(backendCalls, 0);

  // 200 queued, running, complete (with sanitization of internal fields)
  const fixtures = [
    {
      upstream: {
        submission_id: validId,
        status: "queued",
        module: samplePack.module,
        queue_depth: 3,
        verified: null,
        ip_hash: "internal-secret-hash",
        lease_id: "lease-internal",
      },
      expected: {
        submission_id: validId,
        status: "queued",
        module: samplePack.module,
        queue_depth: 3,
      },
    },
    {
      upstream: {
        submission_id: validId,
        status: "running",
        module: samplePack.module,
        queue_depth: 0,
        internal_worker: "worker-1",
      },
      expected: {
        submission_id: validId,
        status: "running",
        module: samplePack.module,
        queue_depth: 0,
      },
    },
    {
      upstream: {
        submission_id: validId,
        status: "complete",
        module: samplePack.module,
        queue_depth: 0,
        verified: true,
        outcomes: {correct: 1, not_decided: 0, wrong: 0, total: 1},
        rebuild_sha256: "b".repeat(64),
        account_markdown: "do-not-echo",
      },
      expected: {
        submission_id: validId,
        status: "complete",
        module: samplePack.module,
        queue_depth: 0,
        verified: true,
        outcomes: {correct: 1, not_decided: 0, wrong: 0, total: 1},
        rebuild_sha256: "b".repeat(64),
      },
    },
    {
      upstream: {
        submission_id: validId,
        status: "complete",
        module: samplePack.module,
        queue_depth: 0,
        verified: false,
        outcomes: {correct: 2, not_decided: 1, wrong: 0, total: 3},
        rebuild_sha256: "a".repeat(64),
        account_markdown: "do-not-echo",
      },
      expected: {
        submission_id: validId,
        status: "complete",
        module: samplePack.module,
        queue_depth: 0,
        verified: false,
        outcomes: {correct: 2, not_decided: 1, wrong: 0, total: 3},
        rebuild_sha256: "a".repeat(64),
      },
    },
    {
      upstream: {
        submission_id: validId,
        status: "failed",
        module: samplePack.module,
        queue_depth: 0,
        error: "Reformalizer timed out.",
      },
      expected: {
        submission_id: validId,
        status: "failed",
        module: samplePack.module,
        queue_depth: 0,
        error: "Reformalizer timed out.",
      },
    },
  ];

  for (const {upstream, expected} of fixtures) {
    const res = await dispatch(new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}), env, async (url, opts) => {
      backendCalls++;
      assert.equal(url, "https://desk.internal.example/internal/status");
      assert.equal(opts.method, "POST");
      assert.equal(opts.headers.Authorization, "Bearer secret-origin-token");
      assert.equal(opts.headers["Content-Type"], "application/json");
      assert.deepEqual(JSON.parse(opts.body), {submission_id: validId});
      return Response.json(upstream, {status: 200});
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(await res.json(), expected);
  }
  assert.equal(backendCalls, fixtures.length);

  // 404 unknown submission_id
  const notFoundRes = await dispatch(
    new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}),
    env,
    async () => Response.json({error: "not found"}, {status: 404})
  );
  assert.equal(notFoundRes.status, 404);
  assert.deepEqual(await notFoundRes.json(), {error: "Unknown submission_id."});

  // 503 when desk env is unconfigured
  for (const missingEnv of [{...env, DESK_BACKEND_URL: ""}, {...env, DESK_ORIGIN_SECRET: ""}]) {
    const unconfRes = await dispatch(new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}), missingEnv);
    assert.equal(unconfRes.status, 503);
    assert.deepEqual(await unconfRes.json(), {error: "Verification desk is not configured."});
  }

  // 503 on unexpected upstream status, invalid JSON body, or network failure
  const bad502 = await dispatch(
    new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}),
    env,
    async () => new Response("bad gateway", {status: 502})
  );
  assert.equal(bad502.status, 503);

  const badJson = await dispatch(
    new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}),
    env,
    async () => Response.json(["not-an-object"], {status: 200})
  );
  assert.equal(badJson.status, 503);

  const netErr = await dispatch(
    new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}),
    env,
    async () => {
      throw new TypeError("fetch failed");
    }
  );
  assert.equal(netErr.status, 503);
});

test("buckets IPv6 client IPs by /64 prefix while keeping IPv4 and IPv4-mapped IPv6 canonical", async () => {
  // IPv4 preserved as-is
  assert.equal(bucketClientIp("203.0.113.10"), "203.0.113.10");
  assert.equal(bucketClientIp(" 198.51.100.7 "), "198.51.100.7");

  // Full 8-hextet and compressed IPv6 in the same /64 collapse to one bucket
  assert.equal(
    bucketClientIp("2001:0db8:85a3:0000:0000:8a2e:0370:7334"),
    "2001:0db8:85a3:0000::/64"
  );
  assert.equal(
    bucketClientIp("2001:db8:85a3::8a2e:370:7334"),
    "2001:0db8:85a3:0000::/64"
  );
  assert.equal(
    bucketClientIp("2001:DB8:85A3::1%eth0"),
    "2001:0db8:85a3:0000::/64"
  );
  assert.equal(bucketClientIp("::1"), "0000:0000:0000:0000::/64");
  assert.equal(bucketClientIp("2606:4700:4700::1111"), "2606:4700:4700:0000::/64");

  // Distinct /64 prefixes produce distinct buckets
  assert.notEqual(
    bucketClientIp("2001:db8:85a3:0::1"),
    bucketClientIp("2001:db8:85a3:1::1")
  );

  // IPv4-mapped IPv6 normalizes to canonical IPv4 (does not collapse into 0000::/64)
  assert.equal(bucketClientIp("::ffff:203.0.113.10"), "203.0.113.10");
  assert.equal(bucketClientIp("::FFFF:203.0.113.10"), "203.0.113.10");
  assert.equal(bucketClientIp("0:0:0:0:0:ffff:cb00:710a"), "203.0.113.10");

  // End-to-end: /desk/next and /desk/submit share ip_hash within the same /64,
  // and reject a different /64 with 403.
  const seenIpHashes = [];
  const leaseRes = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}, "2001:db8:abcd:0012::1"),
    env,
    async (_url, opts) => {
      seenIpHashes.push(JSON.parse(opts.body).ip_hash);
      return Response.json(samplePack);
    }
  );
  assert.equal(leaseRes.status, 200);
  const expectedBucketHash = await digest("desk-ip:2001:0db8:abcd:0012::/64");
  assert.equal(seenIpHashes[0], expectedBucketHash);

  const maturedIpv6Token = await signClaim(env, "desk-lease", {
    jti: "lease-v6",
    ip: expectedBucketHash,
    pkg: samplePack.package,
    mod: samplePack.module,
    pin: samplePack.source_commit,
    decls: samplePack.declarations,
    iat: Math.floor(Date.now() / 1000) - 20,
  }, 3600);

  // Different host interface ID in the same /64 -> accepted (202)
  const sameSlash64Res = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedIpv6Token,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }, "2001:0db8:abcd:12:dead:beef:cafe:9999"),
    env,
    async (_url, opts) => {
      assert.equal(JSON.parse(opts.body).ip_hash, expectedBucketHash);
      return Response.json({submission_id: "sub-v6"}, {status: 202});
    }
  );
  assert.equal(sameSlash64Res.status, 202);

  // Different /64 -> rejected (403)
  const diffSlash64Res = await dispatch(
    deskReq("/desk/submit", {
      lease_token: maturedIpv6Token,
      informalizer_model: "claude-opus-5-5",
      rights_cc_by_4_0: true,
      account_markdown: validProse,
    }, "2001:db8:abcd:0013::1"),
    env,
    async () => Response.json({submission_id: "should-not-run"}, {status: 202})
  );
  assert.equal(diffSlash64Res.status, 403);
});

test("validates and forwards optional module field on /desk/next", async () => {
  // Invalid types and lengths rejected with 400 without calling backend
  for (const badModule of [123, true, {}, [], "", "   ", "a".repeat(513), "Bad\nModule"]) {
    let backendCalled = false;
    const res = await dispatch(
      deskReq("/desk/next", {
        informalizer_model: "claude-opus-5-5",
        module: badModule,
      }),
      env,
      async () => {
        backendCalled = true;
        return Response.json(samplePack);
      }
    );
    assert.equal(res.status, 400, `expected 400 for module=${JSON.stringify(badModule)}`);
    assert.equal(backendCalled, false);
  }

  // Omitted module is not added to backend payload
  let seenPayload = null;
  const omittedRes = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}),
    env,
    async (_url, opts) => {
      seenPayload = JSON.parse(opts.body);
      return Response.json(samplePack);
    }
  );
  assert.equal(omittedRes.status, 200);
  assert.equal(Object.hasOwn(seenPayload, "module"), false);

  // Valid module string (trimmed) is forwarded to backend
  let forwardedPayload = null;
  const okRes = await dispatch(
    deskReq("/desk/next", {
      informalizer_model: "claude-opus-5-5",
      module: "  Formalism.RealPlaceAnalysis.StatementE  ",
    }),
    env,
    async (_url, opts) => {
      forwardedPayload = JSON.parse(opts.body);
      return Response.json(samplePack);
    }
  );
  assert.equal(okRes.status, 200);
  assert.equal(forwardedPayload.module, "Formalism.RealPlaceAnalysis.StatementE");
});

test("preserves retry_after_seconds and Retry-After header on backend 429 while stripping extra fields", async () => {
  // Backend 429 with JSON retry_after_seconds and extra internal keys
  const json429Res = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}),
    env,
    async () => Response.json({
      error: "IP cooldown active.",
      retry_after_seconds: 180,
      ip_hash: "secret-hash",
      internal_reason: "zero-verified-streak",
    }, {status: 429})
  );
  assert.equal(json429Res.status, 429);
  assert.equal(json429Res.headers.get("Retry-After"), "180");
  assert.deepEqual(await json429Res.json(), {
    error: "IP cooldown active.",
    retry_after_seconds: 180,
  });

  // Backend 429 with only HTTP Retry-After header
  const header429Res = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}),
    env,
    async () => Response.json({
      error: "Rate limited.",
      secret_debug: "do-not-leak",
    }, {status: 429, headers: {"Retry-After": "45"}})
  );
  assert.equal(header429Res.status, 429);
  assert.equal(header429Res.headers.get("Retry-After"), "45");
  assert.deepEqual(await header429Res.json(), {
    error: "Rate limited.",
    retry_after_seconds: 45,
  });

  // Non-positive or non-integer retry_after_seconds is not forwarded
  const badRetryRes = await dispatch(
    deskReq("/desk/next", {informalizer_model: "claude-opus-5-5"}),
    env,
    async () => Response.json({
      error: "Rate limited.",
      retry_after_seconds: 0,
      extra: "strip-me",
    }, {status: 429})
  );
  assert.equal(badRetryRes.status, 429);
  assert.equal(badRetryRes.headers.get("Retry-After"), null);
  assert.deepEqual(await badRetryRes.json(), {error: "Rate limited."});
});

test("allowlists compact declarations entries on /desk/status/<id> and strips extra keys", async () => {
  const validId = "8910a099-caae-44ea-ace6-f9ea42cc93bc";
  const res = await dispatch(
    new Request(`${env.ORIGIN}/desk/status/${validId}`, {method: "GET"}),
    env,
    async () => Response.json({
      submission_id: validId,
      status: "complete",
      package: samplePack.package,
      module: samplePack.module,
      queue_depth: 0,
      verified: false,
      outcomes: {correct: 1, not_decided: 0, wrong: 1},
      rebuild_sha256: "c".repeat(64),
      declarations: [
        {
          name: "Formalism.RealPlaceAnalysis.StatementE.mainThm",
          outcome: "correct",
          statement_pass: true,
          kernel_pass: true,
          note: "internal comparator note",
          kernel_note: "internal kernel trace",
          axioms: ["propext", "Classical.choice"],
          errors: [],
          detail: "debug detail",
        },
        {
          name: "Formalism.RealPlaceAnalysis.StatementE.auxLemma",
          outcome: "wrong",
          statement_pass: false,
          kernel_pass: false,
          note: "type mismatch",
          axioms: ["sorryAx"],
        },
        {name: "malformed-entry", outcome: "wrong", statement_pass: "not-a-bool", kernel_pass: false},
        "not-an-object",
      ],
    }, {status: 200})
  );
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await res.json(), {
    submission_id: validId,
    status: "complete",
    package: samplePack.package,
    module: samplePack.module,
    queue_depth: 0,
    verified: false,
    outcomes: {correct: 1, not_decided: 0, wrong: 1},
    rebuild_sha256: "c".repeat(64),
    declarations: [
      {
        name: "Formalism.RealPlaceAnalysis.StatementE.mainThm",
        outcome: "correct",
        statement_pass: true,
        kernel_pass: true,
      },
      {
        name: "Formalism.RealPlaceAnalysis.StatementE.auxLemma",
        outcome: "wrong",
        statement_pass: false,
        kernel_pass: false,
      },
    ],
  });
});
