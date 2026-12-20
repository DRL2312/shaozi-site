const REPO = "DRL2312/shaozi-site";
const API = "https://api.github.com/repos/" + REPO + "/contents/";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json;charset=utf-8" } });
}
function b64encode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin);
}
function b64decode(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
async function gh(env, path, opts = {}) {
  const r = await fetch(API + path, {
    ...opts,
    headers: {
      "authorization": "Bearer " + env.GITHUB_TOKEN,
      "accept": "application/vnd.github+json",
      "user-agent": "shaozi-admin",
      ...(opts.headers || {})
    }
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || ("GitHub API " + r.status));
  return data;
}
async function putFile(env, path, contentB64, message) {
  let sha;
  try { sha = (await gh(env, path)).sha; } catch (e) { /* new file */ }
  return gh(env, path, {
    method: "PUT",
    body: JSON.stringify({ message, content: contentB64, ...(sha ? { sha } : {}) })
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN) return json({ error: "后台未配置：缺少 ADMIN_PASSWORD 或 GITHUB_TOKEN" }, 500);
  const body = await request.json().catch(() => ({}));
  if (body.password !== env.ADMIN_PASSWORD) {
    await new Promise(r => setTimeout(r, 1200));
    return json({ error: "密码错误" }, 401);
  }
  try {
    if (body.action === "login") return json({ ok: true });

    if (body.action === "list") {
      const files = await gh(env, "content/posts");
      const posts = [];
      for (const f of files.filter(f => f.name.endsWith(".md"))) {
        const c = await gh(env, "content/posts/" + f.name);
        const text = b64decode(c.content);
        const title = (text.match(/title:\s*"?([^"\n]+)"?/) || [])[1] || f.name;
        const draft = /draft:\s*true/.test(text);
        posts.push({ file: f.name, title, draft });
      }
      return json({ posts });
    }

    if (body.action === "get") {
      const c = await gh(env, "content/posts/" + body.file);
      return json({ text: b64decode(c.content) });
    }

    if (body.action === "delete") {
      const c = await gh(env, "content/posts/" + body.file);
      await gh(env, "content/posts/" + body.file, {
        method: "DELETE",
        body: JSON.stringify({ message: "删除文章 " + body.file, sha: c.sha })
      });
      return json({ ok: true });
    }

    if (body.action === "upload") {
      const safe = body.name.replace(/[^\w.\-]/g, "_");
      const path = "static/images/" + Date.now() + "-" + safe;
      await putFile(env, path, body.data, "上传图片 " + safe);
      return json({ url: "/" + path.replace("static/", "") });
    }

    if (body.action === "listImages") {
      const files = await gh(env, "static/images");
      return json({ images: files.filter(f => /\.(png|jpe?g|gif|webp)$/i.test(f.name)).map(f => ({ name: f.name, url: "/images/" + f.name, size: f.size })) });
    }
    if (body.action === "deleteImage") {
      const c = await gh(env, "static/images/" + body.name);
      await gh(env, "static/images/" + body.name, { method: "DELETE", body: JSON.stringify({ message: "删除图片 " + body.name, sha: c.sha }) });
      return json({ ok: true });
    }
    if (body.action === "publish") {
      const now = new Date(Date.now() + 8 * 3600 * 1000);
      const date = now.toISOString().slice(0, 10);
      const file = body.file || ("post-" + date.replace(/-/g, "") + "-" + now.toISOString().slice(11, 19).replace(/:/g, "") + ".md");
      const cats = body.category ? `["${body.category}"]` : "[]";
      const tags = body.tags ? "[" + body.tags.split(/[,，]/).map(t => `"${t.trim()}"`).filter(t => t !== '""').join(", ") + "]" : "[]";
      const md = `---\ntitle: "${body.title.replace(/"/g, "'")}"\ndate: ${date}\ndraft: ${body.draft ? "true" : "false"}\ncategories: ${cats}\ntags: ${tags}\ndescription: "${(body.description || "").replace(/"/g, "'")}"\n---\n\n${body.content}\n`;
      await putFile(env, "content/posts/" + file, b64encode(md), (body.file ? "更新文章 " : "发布文章 ") + body.title);
      return json({ ok: true, file, url: "/posts/" + file.replace(/\.md$/, "") + "/" });
    }

    return json({ error: "未知操作" }, 400);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
