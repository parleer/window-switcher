<p align="center"><img src="https://ryanparlee.com/window-switcher/images/icon.png" width="96" alt=""></p>

<h1 align="center">Window Switcher</h1>

<p align="center"><b>Remarkably simpler and faster window switcher for the Mac.</b><br>
Press <kbd>⌥</kbd> <kbd>Tab</kbd> to see every window on every desktop, including browser tabs.
Switch by short key, instant search, or click.</p>

<p align="center"><a href="https://ryanparlee.com/window-switcher/">Website</a> · <a href="https://github.com/parleer/window-switcher/releases/latest">Download</a> ·
Free · No account · macOS 13 or later</p>

![The switcher open over a busy desktop: every app with its key, every window and tab beneath it with its own letters](https://ryanparlee.com/window-switcher/images/mega/switcher.png)

## Install

**[Download the latest version](https://github.com/parleer/window-switcher/releases/latest)**, open the disk image and drag Window
Switcher to Applications. Or with [Homebrew](https://brew.sh):

```sh
brew install --cask parleer/tap/window-switcher
```

Open it and press <kbd>⌥</kbd> <kbd>Tab</kbd>. The first time, it asks for Accessibility
(System Settings › Privacy & Security › Accessibility), which is how it lists and switches
windows. It reads titles, not pixels, so Screen Recording isn't needed.

Requires macOS 13 Ventura or later, on Apple silicon or Intel. Signed and notarized.

## How it works

Every app gets a key, and every window a letter. Press the app's key, then the window's letter.

![After pressing i, iTerm2's windows and tabs are lit with their letters a to h; everything else is dimmed](https://ryanparlee.com/window-switcher/images/mega/letters.png)

Or press <kbd>/</kbd> and type a few letters of a window's title, its address or its Chrome
profile. The list narrows as you type.

![Searching for "acme" narrows the switcher to two Chrome tabs in the Acme profile](https://ryanparlee.com/window-switcher/images/mega/search.png)

## Features

- **Every window, every desktop.** Other desktops and full-screen apps are in the same list.
  Pick one and macOS switches you there.
- **Back to the exact window.** Pick an app and you get the window you were last using in it,
  wherever that window is.
- **Browser and terminal tabs.** Turn on tabs for Chrome, Safari or iTerm2 and each tab gets its
  own row and key. Off by default.
- **Keys that don't change.** Every app gets a key and keeps it. Window letters follow the order
  windows were opened, so they don't shuffle.
- **Search.** Press <kbd>/</kbd> and type a few letters of a window's title, its address or its
  Chrome profile.
- **Group by profile.** Chrome's windows and tabs sit under each profile's name, in its colour.
  Work, personal and client accounts stay apart.
- **Customizable shortcuts.** Open it with <kbd>⌥</kbd> <kbd>Tab</kbd>, take over
  <kbd>⌘</kbd> <kbd>Tab</kbd>, or record your own shortcut. Choose keys for the apps and windows
  you use most.
- **All your displays.** Windows on every display are in the one list. The switcher opens on the
  screen you're working on, or the one with the pointer if you'd rather.
- **Your text size.** It follows your Mac's text size. Press <kbd>⌘</kbd> <kbd>+</kbd> or
  <kbd>⌘</kbd> <kbd>−</kbd> while it's open to make everything bigger or smaller.

## Compared with ⌘⇥ and Mission Control

| | Window Switcher | macOS |
|---|---|---|
| Back to the window you left | The exact window, even on another desktop | A window of that app on the current desktop, if there is one |
| Browser and terminal tabs | Chrome, Safari and iTerm2, optional | No |
| Search windows and tabs by name | Title, address or Chrome profile | No |
| Pick a window, not just an app | App's key, then the window's letter | ⌘\` cycles the front app's windows |
| Keys that stay the same | App keys stay put; window letters follow opening order | Apps are ordered by most recent use |
| Windows on other desktops in the same list | Including full-screen apps | As thumbnails in Mission Control |
| Stays open after you let go | Waits for your key, or Esc | Closes when you release ⌘ |
| Opens apps that aren't running | For apps you've given a key | Open apps only |

## Quiet by design

- **Free.** No account, no trial, no subscription.
- **Nothing in the background.** No key logging, no polling. It wakes when you press
  <kbd>⌥</kbd> <kbd>Tab</kbd>.
- **Never installs itself.** It checks this repository once a day and tells you about updates.
  You download them when you want, or run `brew upgrade window-switcher`.

More on the [website](https://ryanparlee.com/window-switcher/).
