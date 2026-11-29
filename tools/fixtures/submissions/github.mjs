// In-memory GitHub responses for offline admission and runtime measurements.
export function githubFixture(env) {
  const refs = new Map(), pulls = [], commits = [], requests = [];
  const fixture = {queries:[],refs, pulls, commits, requests, loseResponse:false, hidden:false, isPrivate:true, repoName:"fixture/notes"};
  const reply = (data, status = 200) => Response.json(data,{status});
  fixture.send = async (url, init) => {
    const path = new URL(url).pathname;
    const verb = init.method || "GET";
    const body = init.body && JSON.parse(init.body);
    requests.push([verb,path]);
    if (path === "/login/oauth/access_token") {
      fixture.exchange = body;
      return reply({access_token:"user-fixture"});
    }
    if (path === "/user" && init.headers.Authorization === "Bearer user-fixture") {
      return reply({type:"User",id:248182468,login:"dial481"});
    }
    if (path === "/app/installations/7/access_tokens") {
      if (body.repository_ids[0] !== Number(env.REPO_ID)) throw Error("Wrong repository");
      fixture.jwt = init.headers.Authorization.slice(7);
      return reply({token:"installation-fixture",expires_at:new Date(Date.now() + (fixture.grantLifetime ?? 3600000)).toISOString()}, 201);
    }
    if (init.headers.Authorization !== "Bearer installation-fixture") throw Error("Wrong token");
    if (path === "/repositories/1") return reply({id:1,private:fixture.isPrivate,node_id:"fixture",full_name:"fixture/notes"});
    if (path === "/graphql") {
      fixture.queries.push(body.query);
      if (!body.query.includes("pullRequests")) return reply({data:{node:{databaseId:1,isPrivate:fixture.isPrivate,
        nameWithOwner:fixture.repoName,ref:{target:{oid:fixture.parent || "parent",tree:{oid:"base-tree"}}}}}});
      const offset = Number(body.variables.after || 0);
      const next = offset + body.variables.first;
      return reply({data:{node:{pullRequests:{nodes:fixture.hidden ? [] : pulls.slice(offset,next).map(({number,headRefName})=>({number,headRefName})),
        pageInfo:{hasNextPage:pulls.length > next,endCursor:String(next)}}}}});
    }
    const prefix = "/repos/" + fixture.repoName;
    if (!path.startsWith(prefix)) throw Error("Unexpected repository");
    const route = path.slice(prefix.length);
    if (route === "/git/ref/heads/main") return reply({object:{sha:"parent"}});
    if (route === "/git/refs" && verb === "POST") {
      if (refs.has(body.ref)) return reply({},422);
      refs.set(body.ref,body.sha);
      return reply({},201);
    }
    if (route === "/git/refs/heads/submission-admission-lock" && verb === "DELETE") {
      refs.delete("refs/heads/submission-admission-lock");
      return new Response(null,{status:204});
    }
    if (route === "/git/commits/parent") return reply({tree:{sha:"base-tree"}});
    if (route === "/git/blobs") { fixture.blob = body.content; return reply({sha:"b".repeat(40)},201); }
    if (route === "/git/trees") { fixture.tree = body.tree; return reply({sha:"tree"},201); }
    if (route === "/git/commits") { commits.push(body); return reply({sha:"a".repeat(40)},201); }
    if (route === "/pulls" && verb === "POST") {
      const number = pulls.length+1;
      pulls.unshift({number,headRefName:body.head,body:body.body});
      if (fixture.loseResponse) throw Error("Response lost");
      return reply({number,html_url:"https://example.org/pull/" + number},201);
    }
    throw Error("Unexpected GitHub operation");
  };
  return fixture;
}
