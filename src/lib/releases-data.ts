// 自动生成：由 scripts/fetch-releases.py 产出（GitHub Release 真实数据，构建时更新）
export interface ReleaseDownload {
  platform: string;
  icon: string;
  version: string;
  requirement: string;
  buttonText: string;
  buttonIcon: string;
  url: string;
  comingSoon: boolean;
}
export interface ProductRelease {
  version: string;
  publishedAt: string;
  downloads: ReleaseDownload[];
}

export const releasesData: Record<string, ProductRelease> = {
  "lzmail": {
    "version": "v1.0.1",
    "publishedAt": "2026-12-28T12:43:32Z",
    "downloads": [
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v1.0.1",
        "requirement": "Windows 10/11 · 便携版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-windows-x64-1.0.1.exe",
        "comingSoon": false
      },
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v1.0.1",
        "requirement": "Windows 10/11 · 安装版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-windows-x64-setup-1.0.1.exe",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.1",
        "requirement": "macOS 11+ · ARM64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-macos-arm64-1.0.1.dmg",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.1",
        "requirement": "macOS 11+ · AMD64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-macos-x86_64-1.0.1.dmg",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v1.0.1",
        "requirement": "Linux x64 · AppImage",
        "buttonText": "下载 AppImage",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-linux-x64-1.0.1.AppImage",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v1.0.1",
        "requirement": "Linux x64 · deb",
        "buttonText": "下载 deb",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-linux-x64-1.0.1.deb",
        "comingSoon": false
      },
      {
        "platform": "iOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.1",
        "requirement": "iOS 12+ · IPA",
        "buttonText": "下载 IPA",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-ios-1.0.1-unsigned.ipa",
        "comingSoon": false
      },
      {
        "platform": "Android",
        "icon": "ri-android-fill",
        "version": "v1.0.1",
        "requirement": "APK",
        "buttonText": "下载 APK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/lzmail-android-1.0.1-debug.apk",
        "comingSoon": false
      },
      {
        "platform": "LCMD",
        "icon": "ri-box-3-line",
        "version": "v1.0.1",
        "requirement": "LPK",
        "buttonText": "安装 LPK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzmail/releases/download/v1.0.1/cloud.lazycat.app.lzmail-v1.0.1.lpk",
        "comingSoon": false
      }
    ]
  },
  "lzc2vsdx": {
    "version": "v1.0.9",
    "publishedAt": "2026-12-28T12:56:17Z",
    "downloads": [
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v1.0.9",
        "requirement": "Windows 10/11 · 便携版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzc2vsdx/releases/download/v1.0.9/lzc2vsdx-win-x86_64-1.0.9.exe",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.9",
        "requirement": "macOS 11+ · ARM64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzc2vsdx/releases/download/v1.0.9/lzc2vsdx-mac-arm64-1.0.9.dmg",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.9",
        "requirement": "macOS 11+ · AMD64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzc2vsdx/releases/download/v1.0.9/lzc2vsdx-mac-x64-1.0.9.dmg",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v1.0.9",
        "requirement": "Linux x64 · AppImage",
        "buttonText": "下载 AppImage",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzc2vsdx/releases/download/v1.0.9/lzc2vsdx-linux-x86_64-1.0.9.AppImage",
        "comingSoon": false
      },
      {
        "platform": "LCMD",
        "icon": "ri-box-3-line",
        "version": "v1.0.9",
        "requirement": "LPK",
        "buttonText": "安装 LPK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzc2vsdx/releases/download/v1.0.9/cloud.lazycat.app.c2vsdx-1.0.9.lpk",
        "comingSoon": false
      }
    ]
  },
  "lptv": {
    "version": "v1.0.0",
    "publishedAt": "2026-11-28T12:31:55Z",
    "downloads": [
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v1.0.0",
        "requirement": "Windows 10/11 · 安装版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-1.0.0-setup.exe",
        "comingSoon": false
      },
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v1.0.0",
        "requirement": "Windows 10/11 · 便携版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-1.0.0-portable.exe",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.0",
        "requirement": "macOS 11+ · ARM64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-mac-arm64-1.0.0.dmg",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.0",
        "requirement": "macOS 11+ · AMD64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-mac-x64-1.0.0.dmg",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v1.0.0",
        "requirement": "Linux x64 · AppImage",
        "buttonText": "下载 AppImage",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-linux-x86_64-1.0.0.AppImage",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v1.0.0",
        "requirement": "Linux x64 · deb",
        "buttonText": "下载 deb",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-linux-amd64-1.0.0.deb",
        "comingSoon": false
      },
      {
        "platform": "Android",
        "icon": "ri-android-fill",
        "version": "v1.0.0",
        "requirement": "APK",
        "buttonText": "下载 APK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/LPTV-all-1.0.0-debug.apk",
        "comingSoon": false
      },
      {
        "platform": "LCMD",
        "icon": "ri-box-3-line",
        "version": "v1.0.0",
        "requirement": "LPK",
        "buttonText": "安装 LPK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lptv/releases/download/v1.0.0/cloud.lazycat.catlink.lptv-v1.0.0.lpk",
        "comingSoon": false
      }
    ]
  },
  "lzeditor": {
    "version": "v0.9.0",
    "publishedAt": "2026-12-26T08:48:14Z",
    "downloads": [
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v0.9.0",
        "requirement": "Windows 10/11 · 安装版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-win-setup.exe",
        "comingSoon": false
      },
      {
        "platform": "Windows",
        "icon": "ri-windows-fill",
        "version": "v0.9.0",
        "requirement": "Windows 10/11 · 便携版",
        "buttonText": "下载 EXE",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-win-portable.exe",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v0.9.0",
        "requirement": "macOS 11+ · ARM64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-mac-arm64.dmg",
        "comingSoon": false
      },
      {
        "platform": "macOS",
        "icon": "ri-apple-fill",
        "version": "v0.9.0",
        "requirement": "macOS 11+ · AMD64",
        "buttonText": "下载 DMG",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-mac-x64.dmg",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v0.9.0",
        "requirement": "Linux x64 · AppImage",
        "buttonText": "下载 AppImage",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-linux-x86_64.AppImage",
        "comingSoon": false
      },
      {
        "platform": "Linux",
        "icon": "ri-ubuntu-fill",
        "version": "v0.9.0",
        "requirement": "Linux x64 · deb",
        "buttonText": "下载 deb",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/lzeditor-0.9.0-linux-amd64.deb",
        "comingSoon": false
      },
      {
        "platform": "LCMD",
        "icon": "ri-box-3-line",
        "version": "v0.9.0",
        "requirement": "LPK",
        "buttonText": "安装 LPK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/lzeditor/releases/download/v0.9.0/cloud.lazycat.app.lzeditor-v0.9.0.lpk",
        "comingSoon": false
      }
    ]
  },
  "msst": {
    "version": "v1.0.1",
    "publishedAt": "2026-12-28T05:45:30Z",
    "downloads": [
      {
        "platform": "iOS",
        "icon": "ri-apple-fill",
        "version": "v1.0.1",
        "requirement": "iOS 12+ · IPA",
        "buttonText": "下载 IPA",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/msst/releases/download/v1.0.1/msst-v1.0.1-arm64-unsigned.ipa",
        "comingSoon": false
      },
      {
        "platform": "Android",
        "icon": "ri-android-fill",
        "version": "v1.0.1",
        "requirement": "Android 8.0+ · ARM64",
        "buttonText": "下载 APK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/msst/releases/download/v1.0.1/msst-v1.0.1-arm64-v8a-debug.apk",
        "comingSoon": false
      },
      {
        "platform": "Android",
        "icon": "ri-android-fill",
        "version": "v1.0.1",
        "requirement": "Android 8.0+ · ARMv7",
        "buttonText": "下载 APK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/msst/releases/download/v1.0.1/msst-v1.0.1-armeabi-v7a-debug.apk",
        "comingSoon": false
      },
      {
        "platform": "LCMD",
        "icon": "ri-box-3-line",
        "version": "v1.0.1",
        "requirement": "LPK",
        "buttonText": "安装 LPK",
        "buttonIcon": "ri-download-2-line",
        "url": "https://github.com/sikenali/msst/releases/download/v1.0.1/cloud.lazycat.app.msst-v1.0.1.lpk",
        "comingSoon": false
      }
    ]
  }
};

export function getRelease(repo: string): ProductRelease | undefined {
  return releasesData[repo];
}
