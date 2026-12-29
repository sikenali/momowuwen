#!/usr/bin/env python3
"""fetch-releases.py — 构建时抓取 GitHub 最新 Release，生成 src/lib/releases-data.ts。

在 prebuild 阶段运行：调 GitHub REST API 拿每个 repo 最新稳定版（非 draft 非
prerelease），按文件名规则把资产归类成固定顺序的下载列表，生成
src/lib/releases-data.ts。任何异常（网络/限流/无 release）都保留旧文件并
退出 0，保证构建不因 GitHub API 失败而中断。
"""
import json
import os
import subprocess
import sys
import urllib.request
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_TS = ROOT / "src" / "lib" / "releases-data.ts"

# 槽位元数据：order 决定展示顺序（固定平台顺序），title/icon/requirement/buttonText 决定卡片内容。
SLOT_META = {
    "windows-setup": {"order": 0, "title": "Windows", "icon": "ri-windows-fill", "requirement": "Windows 10/11 · 安装版", "buttonText": "下载 EXE"},
    "windows-portable": {"order": 1, "title": "Windows", "icon": "ri-windows-fill", "requirement": "Windows 10/11 · 便携版", "buttonText": "下载 EXE"},
    "windows-single": {"order": 0, "title": "Windows", "icon": "ri-windows-fill", "requirement": "", "buttonText": "下载 EXE"},
    "macos-arm": {"order": 2, "title": "macOS", "icon": "ri-apple-fill", "requirement": "macOS 11+ · ARM64", "buttonText": "下载 DMG"},
    "macos-x64": {"order": 3, "title": "macOS", "icon": "ri-apple-fill", "requirement": "macOS 11+ · AMD64", "buttonText": "下载 DMG"},
    "linux-appimage": {"order": 4, "title": "Linux", "icon": "ri-ubuntu-fill", "requirement": "Linux x64 · AppImage", "buttonText": "下载 AppImage"},
    "linux-deb": {"order": 5, "title": "Linux", "icon": "ri-ubuntu-fill", "requirement": "Linux x64 · deb", "buttonText": "下载 deb"},
    "ipa": {"order": 5.5, "title": "iOS", "icon": "ri-apple-fill", "requirement": "iOS 12+ · IPA", "buttonText": "下载 IPA"},
    "android": {"order": 6, "title": "Android", "icon": "ri-android-fill", "requirement": "APK", "buttonText": "下载 APK"},
    "android-arm64": {"order": 6.1, "title": "Android", "icon": "ri-android-fill", "requirement": "Android 8.0+ · ARM64", "buttonText": "下载 APK"},
    "android-armeabi": {"order": 6.2, "title": "Android", "icon": "ri-android-fill", "requirement": "Android 8.0+ · ARMv7", "buttonText": "下载 APK"},
    "lpk": {"order": 7, "title": "LCMD", "icon": "ri-box-3-line", "requirement": "LPK", "buttonText": "安装 LPK"},
}

# repo 配置：win_single_variant 决定单 Windows exe（无 setup/portable 标记）归为安装版还是便携版。
REPO_CONFIG = {
    "lzmail": {"win_single_variant": "portable"},
    "lzc2vsdx": {"win_single_variant": "portable"},
    "lptv": {},
    "lzeditor": {},
    "msst": {},
}

VARIANT_LABEL = {"install": "安装版", "portable": "便携版"}


def normalize_version(repo, tag):
    """版本号去掉 repo 名前缀（如 lzeditor-v0.9.0 → v0.9.0），与其它产品 vX.Y.Z 一致。

    仅当 tag 形如 '{repo}-v...' 时剥离；已是 vX.Y.Z 的保持不变。
    """
    prefix = repo + "-"
    return tag[len(prefix):] if tag.startswith(prefix) else tag


def classify_asset(filename):
    """按文件名把资产归类到槽位 key；无法识别返回 None。"""
    f = filename.lower()
    if f.endswith(".lpk"):
        return "lpk"
    if f.endswith(".ipa"):
        return "ipa"
    if f.endswith(".apk"):
        if "arm64" in f or "aarch64" in f:
            return "android-arm64"
        if "armeabi" in f or "armv7" in f:
            return "android-armeabi"
        return "android"
    if f.endswith(".exe"):
        if "setup" in f:
            return "windows-setup"
        if "portable" in f:
            return "windows-portable"
        return "windows-single"
    if f.endswith(".dmg"):
        if "arm64" in f or "aarch64" in f:
            return "macos-arm"
        if "x64" in f or "x86_64" in f or "amd64" in f:
            return "macos-x64"
        return None
    if f.endswith(".appimage"):
        return "linux-appimage"
    if f.endswith(".deb"):
        return "linux-deb"
    return None


def build_downloads(repo_key, release):
    """把 release 的资产归类成固定顺序的下载列表（dict 列表）。"""
    variant = REPO_CONFIG.get(repo_key, {}).get("win_single_variant", "install")
    version = normalize_version(repo_key, release.get("tag_name", ""))
    by_slot = {}
    for asset in release.get("assets", []):
        slot = classify_asset(asset.get("name", ""))
        if slot is None or slot in by_slot:
            continue
        by_slot[slot] = asset

    downloads = []
    for slot in sorted(by_slot, key=lambda s: SLOT_META[s]["order"]):
        asset = by_slot[slot]
        meta = SLOT_META[slot]
        requirement = meta["requirement"]
        if slot == "windows-single":
            requirement = f"Windows 10/11 · {VARIANT_LABEL.get(variant, '安装版')}"
        downloads.append({
            "platform": meta["title"],
            "icon": meta["icon"],
            "version": version,
            "requirement": requirement,
            "buttonText": meta["buttonText"],
            "buttonIcon": "ri-download-2-line",
            "url": asset.get("browser_download_url", ""),
            "comingSoon": False,
        })
    return downloads


def fetch_latest_release(repo, token=None):
    """调 GitHub API 取第一个非 draft 非 prerelease 的 release。"""
    url = f"https://api.github.com/repos/sikenali/{repo}/releases?per_page=5"
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "momowuwen-build"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as r:
        releases = json.load(r)
    for rel in releases:
        if not rel.get("draft") and not rel.get("prerelease"):
            return ensure_assets(repo, rel, lambda r, i: fetch_assets(r, i, token))
    return None


def fetch_assets(repo, release_id, token=None):
    """取某个 release 的资产列表（列表端点有时不带 assets，需独立端点补全）。"""
    url = f"https://api.github.com/repos/sikenali/{repo}/releases/{release_id}/assets?per_page=100"
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "momowuwen-build"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def ensure_assets(repo, rel, fetch_assets_fn):
    """release 已带 assets 则直接用；否则用 assets 端点补全（GitHub 列表端点
    在分页/缓存瞬态下可能不返回 assets，导致下载列表被误判为空）。"""
    if rel.get("assets"):
        return rel
    rel["assets"] = fetch_assets_fn(repo, rel.get("id"))
    return rel


def collect_data(fetch_fn):
    """对每个 repo 取稳定版并归类；任一 repo 取不到则抛 RuntimeError（触发保留旧文件回退）。

    不静默跳过缺失 repo：若某个 repo 无可用稳定版而其它正常，仍应整体回退到旧文件，
    避免生成的数据文件悄悄少了该 repo 导致其产品页下载区为空。
    """
    data = {}
    for repo in REPO_CONFIG:
        rel = fetch_fn(repo)
        if rel is None:
            raise RuntimeError(f"{repo} 无可用稳定版")
        data[repo] = {
            "version": normalize_version(repo, rel.get("tag_name", "")),
            "publishedAt": rel.get("published_at", ""),
            "downloads": build_downloads(repo, rel),
        }
    return data


def gh_token():
    """取 GitHub 认证 token：环境变量 > gh cli。避免未认证 API 限流（60次/时）。"""
    tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if tok:
        return tok
    try:
        out = subprocess.run(["gh", "auth", "token"], capture_output=True, text=True, timeout=10)
        if out.returncode == 0 and out.stdout.strip():
            return out.stdout.strip()
    except Exception:
        pass
    return None


def build_ts(data):
    """把数据渲染成 releases-data.ts 的完整源码字符串。"""
    body = "export const releasesData: Record<string, ProductRelease> = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n\n"
    body += "export function getRelease(repo: string): ProductRelease | undefined {\n  return releasesData[repo];\n}\n"
    return (
        "// 自动生成：由 scripts/fetch-releases.py 产出（GitHub Release 真实数据，构建时更新）\n"
        "export interface ReleaseDownload {\n"
        "  platform: string;\n  icon: string;\n  version: string;\n  requirement: string;\n"
        "  buttonText: string;\n  buttonIcon: string;\n  url: string;\n  comingSoon: boolean;\n}\n"
        "export interface ProductRelease {\n  version: string;\n  publishedAt: string;\n  downloads: ReleaseDownload[];\n}\n\n" + body
    )


def main():
    token = gh_token()
    try:
        data = collect_data(lambda repo: fetch_latest_release(repo, token))
        ts = build_ts(data)
        # 原子写入：先写临时文件再替换，仅成功时覆盖旧文件
        tmp = OUT_TS.with_suffix(".ts.tmp")
        tmp.write_text(ts, encoding="utf-8")
        os.replace(tmp, OUT_TS)
    except Exception as e:
        print(f"==> fetch-releases: 抓取失败（{e}），保留旧 {OUT_TS.name}，构建继续")
        sys.exit(0)
    print(f"==> fetch-releases: 已生成 {OUT_TS.name}，repos={list(data.keys())}")


if __name__ == "__main__":
    main()
