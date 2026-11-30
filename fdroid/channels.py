"""After `fdroid update`: mark betas, point clients at the newest stable, before re-signing.

fdroidserver puts no release channels on versions in index-v2, so newer clients would offer
a beta to everyone. Any version whose name has a '-' (0.6.0-beta1) gets releaseChannels
["Beta"], and index-v1's suggested version becomes the newest stable one. entry.json gets
index-v2's new hash; diffs are dropped (they'd patch to the unedited index), so clients fetch
the whole index, which is a few kilobytes.
"""
import hashlib, json, os, shutil, sys

repo = sys.argv[1] if len(sys.argv) > 1 else "repo"
app = "com.subhashh.lumen"

def load(name):
    with open(os.path.join(repo, name)) as f:
        return json.load(f)

def save(name, data):
    with open(os.path.join(repo, name), "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=2 if name == "index-v1.json" else None,
                  separators=None if name == "index-v1.json" else (",", ":"))

v2 = load("index-v2.json")
stable = []
for version in v2["packages"][app]["versions"].values():
    m = version["manifest"]
    if "-" in m["versionName"]:
        version["releaseChannels"] = ["Beta"]
    else:
        version.pop("releaseChannels", None)
        stable.append((m["versionCode"], m["versionName"]))
save("index-v2.json", v2)

v1 = load("index-v1.json")
if stable:
    code, name = max(stable)
    for a in v1["apps"]:
        if a["packageName"] == app:
            a["suggestedVersionCode"] = str(code)
            a["suggestedVersionName"] = name
save("index-v1.json", v1)

path = os.path.join(repo, "index-v2.json")
entry = load("entry.json")
entry["index"]["sha256"] = hashlib.sha256(open(path, "rb").read()).hexdigest()
entry["index"]["size"] = os.path.getsize(path)
entry["diffs"] = {}
save("entry.json", entry)
shutil.rmtree(os.path.join(repo, "diffs"), ignore_errors=True)
print("stable:", max(stable) if stable else None, "betas marked")
