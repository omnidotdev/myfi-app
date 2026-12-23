# @omnidotdev/myfi-app

## 0.1.2

### Patch Changes

- [#59](https://github.com/omnidotdev/myfi-app/pull/59) [`cd62e9a`](https://github.com/omnidotdev/myfi-app/commit/cd62e9a3c4e00b4a14223e297ad10423a82fb0c6) Thanks [@coopbri](https://github.com/coopbri)! - A `BASE_URL` set in the server environment is now honored instead of being replaced by the asset base path.

- [#59](https://github.com/omnidotdev/myfi-app/pull/59) [`cd62e9a`](https://github.com/omnidotdev/myfi-app/commit/cd62e9a3c4e00b4a14223e297ad10423a82fb0c6) Thanks [@coopbri](https://github.com/coopbri)! - Self-hosted installs no longer trust a client-sent `cf-connecting-ip` header for sign-in rate limits and session IPs. Set `TRUSTED_PROXY_HEADERS=cf-connecting-ip` when the app runs behind Cloudflare.

- [#27](https://github.com/omnidotdev/myfi-app/pull/27) [`1db377e`](https://github.com/omnidotdev/myfi-app/commit/1db377e7c85c138fa13c9b5efcb914f710ebbdc5) Thanks [@coopbri](https://github.com/coopbri)! - Press `?` anywhere, or pick "Keyboard shortcuts" in the command palette, to see every keyboard shortcut. Press `b` to show or hide the sidebar.

- [#58](https://github.com/omnidotdev/myfi-app/pull/58) [`7fd6fd3`](https://github.com/omnidotdev/myfi-app/commit/7fd6fd3efa1c93bb5ed57143567eb85b504e47b5) Thanks [@coopbri](https://github.com/coopbri)! - The landing page no longer claims DeFi and NFT tracking and says MyFi is free to start.

- [#55](https://github.com/omnidotdev/myfi-app/pull/55) [`a0dc603`](https://github.com/omnidotdev/myfi-app/commit/a0dc603b98b967f4cdf9f198e4982efc5a789a0e) Thanks [@coopbri](https://github.com/coopbri)! - A workspace address typed with capital letters, like /@Acme, now opens the workspace at its lowercase address.

- [#57](https://github.com/omnidotdev/myfi-app/pull/57) [`33fc4cf`](https://github.com/omnidotdev/myfi-app/commit/33fc4cf0223ec57b592ef2c53ce55bb4c370ea02) Thanks [@coopbri](https://github.com/coopbri)! - The net worth preview on the home page no longer mentions DeFi, which is still coming soon.

- [#27](https://github.com/omnidotdev/myfi-app/pull/27) [`1db377e`](https://github.com/omnidotdev/myfi-app/commit/1db377e7c85c138fa13c9b5efcb914f710ebbdc5) Thanks [@coopbri](https://github.com/coopbri)! - Scrollbars are thin and muted, with the same look as every other Omni app, in light and dark.

## 0.1.1

### Patch Changes

- [#45](https://github.com/omnidotdev/myfi-app/pull/45) [`1a12774`](https://github.com/omnidotdev/myfi-app/commit/1a1277435bb5508c6be0ca778bcae658fcd1e821) Thanks [@coopbri](https://github.com/coopbri)! - Signing out of Omni and back in somewhere else no longer leaves MyFi's workspace pages empty. MyFi notices its sign-in ended and signs you back in on its own (with no prompt while your Omni sign-in is active), returning you to the same page. With several MyFi tabs open, one tab signs in and the others reload once it is done, so sign-in no longer fails when tabs race. If signing back in on its own does not work, the page offers a "Sign in again" button instead.

- [#51](https://github.com/omnidotdev/myfi-app/pull/51) [`bef6ad6`](https://github.com/omnidotdev/myfi-app/commit/bef6ad678dfa6dbcb317b27c4b0afabaef9783ad) Thanks [@coopbri](https://github.com/coopbri)! - The app now serves its own robots.txt and sitemap.xml, so search engines find its public pages at their current address. The structured data in each page's head is now escaped safely.

- [#53](https://github.com/omnidotdev/myfi-app/pull/53) [`99f31d6`](https://github.com/omnidotdev/myfi-app/commit/99f31d65b98f2a6abcb109f802ff158855b82e42) Thanks [@coopbri](https://github.com/coopbri)! - Signing in now uses your existing Omni session instead of asking for your password again. Use "Switch account" or sign out to sign in as someone else.

- [#54](https://github.com/omnidotdev/myfi-app/pull/54) [`186b119`](https://github.com/omnidotdev/myfi-app/commit/186b119c5668727eca271c4afe650fa4e787477f) Thanks [@coopbri](https://github.com/coopbri)! - Stay signed in when you sign in to another Omni app.

- [#50](https://github.com/omnidotdev/myfi-app/pull/50) [`53b5d9f`](https://github.com/omnidotdev/myfi-app/commit/53b5d9fa16e0c02e6b491fa743bb1047365301eb) Thanks [@coopbri](https://github.com/coopbri)! - Updates TanStack Start to fix a cross-site scripting issue.

## 0.1.0

### Minor Changes

- [#20](https://github.com/omnidotdev/myfi-app/pull/20) [`f2ca602`](https://github.com/omnidotdev/myfi-app/commit/f2ca6020bb08493f4d239059e446335b47bb3f6c) Thanks [@coopbri](https://github.com/coopbri)! - When a workspace needs Omni credits to use AI categorization, the suggestion prompt now explains that and offers Buy credits and Upgrade links for the workspace. The Upgrade link now opens the Pro plan for the current workspace.

- [#36](https://github.com/omnidotdev/myfi-app/pull/36) [`e72dd66`](https://github.com/omnidotdev/myfi-app/commit/e72dd66957a4958f8dc7ce3f0efedb48a8d4d400) Thanks [@coopbri](https://github.com/coopbri)! - Signing in or out of Omni in another app now carries over here

- [#35](https://github.com/omnidotdev/myfi-app/pull/35) [`60295f2`](https://github.com/omnidotdev/myfi-app/commit/60295f2a04c8e45c0fd46c1b70a854b53651dc9c) Thanks [@coopbri](https://github.com/coopbri)! - The account menu lists the other Omni accounts signed in on your browser, so switching to one takes a single click. When more than one account is signed in, Sign out ends only the account you use in MyFi, and a new Sign out of all accounts entry ends every one. Links to your Omni account, workspaces, and AI billing now open it as the same account you use in MyFi

- [#34](https://github.com/omnidotdev/myfi-app/pull/34) [`c8326e5`](https://github.com/omnidotdev/myfi-app/commit/c8326e5df5ef1564c0e97dd68a9668b598f8649c) Thanks [@coopbri](https://github.com/coopbri)! - The account menu now has a Switch account option, just above Sign out. It opens the Omni account picker so you can move to another account signed in on this device, or sign in to a different one, and brings you back to the page you were on. Cancelling keeps you signed in as you are.

### Patch Changes

- [#39](https://github.com/omnidotdev/myfi-app/pull/39) [`f428212`](https://github.com/omnidotdev/myfi-app/commit/f4282123ebd2092870fc5fc43a30fc73c02c87d9) Thanks [@coopbri](https://github.com/coopbri)! - A tab left open across an update now moves onto the latest version: coming back to an idle tab reloads it, and while something would be lost (typed text, a running request, or an open dialog) a "MyFi has been updated" notice offers a Reload button. A page that hits a file removed by an update reloads once instead of showing an error

- [#43](https://github.com/omnidotdev/myfi-app/pull/43) [`8fd9407`](https://github.com/omnidotdev/myfi-app/commit/8fd94075dbb9d7a3253e8e437f46201c33b4c055) Thanks [@coopbri](https://github.com/coopbri)! - The "has been updated" notice no longer appears when nothing you use changed, and Reload always lands on the new version

- [`d0070e2`](https://github.com/omnidotdev/myfi-app/commit/d0070e27a355946ebb1cc9cd164d2434a5454b73) Thanks [@coopbri](https://github.com/coopbri)! - Hide the Gusto payroll connect button and the landing page's bank-feeds mention until those integrations are provisioned in production. Payroll and transaction CSV import stay available.

- [#23](https://github.com/omnidotdev/myfi-app/pull/23) [`71c87f8`](https://github.com/omnidotdev/myfi-app/commit/71c87f874169f8d3dabe042129d604f1eae06647) Thanks [@coopbri](https://github.com/coopbri)! - Dropdowns now match the rest of the interface, and tag pickers open a styled list instead of a native multi-select box.

- [#41](https://github.com/omnidotdev/myfi-app/pull/41) [`ffee136`](https://github.com/omnidotdev/myfi-app/commit/ffee13666230bb6491c653c74d32de0aebb658ba) Thanks [@coopbri](https://github.com/coopbri)! - The share image now has a fingerprinted URL that changes whenever the image does, so link previews on Threads, X, LinkedIn, and chat apps show the current card instead of a cached one.

- [#21](https://github.com/omnidotdev/myfi-app/pull/21) [`33c05f7`](https://github.com/omnidotdev/myfi-app/commit/33c05f7bb938212df978ea7f9a1d0f2eb14ad992) Thanks [@coopbri](https://github.com/coopbri)! - Stop writing users' email addresses to the logs: a failed sign-in token check logs only the error message, not the user's email and name, by moving to `@omnidotdev/providers` v0.2.0.

- [#44](https://github.com/omnidotdev/myfi-app/pull/44) [`38f024a`](https://github.com/omnidotdev/myfi-app/commit/38f024a542aa6c3c87dcf2afda4b3c68f2d1e7d4) Thanks [@coopbri](https://github.com/coopbri)! - Show the Early Access badge beside the MyFi name in the public header, matching the app.

- [#18](https://github.com/omnidotdev/myfi-app/pull/18) [`a63e341`](https://github.com/omnidotdev/myfi-app/commit/a63e341a3512ae7fc474b8d4ee27fa32c051d8d1) Thanks [@coopbri](https://github.com/coopbri)! - Fix pages failing to load (HTTP 431) for accounts that belong to many workspaces

- [#32](https://github.com/omnidotdev/myfi-app/pull/32) [`7751c18`](https://github.com/omnidotdev/myfi-app/commit/7751c185e5f1c98f157cedb7ba2b8528ce53968a) Thanks [@coopbri](https://github.com/coopbri)! - Sign-in session data sent to the browser no longer includes the session token

- [#19](https://github.com/omnidotdev/myfi-app/pull/19) [`ce02d33`](https://github.com/omnidotdev/myfi-app/commit/ce02d3374f833740e432939c6d0664c05887c05d) Thanks [@coopbri](https://github.com/coopbri)! - Removed the Audit Log settings page, which could not load any activity. It will return once workspace activity is recorded and available to view.

- [#29](https://github.com/omnidotdev/myfi-app/pull/29) [`f64f51d`](https://github.com/omnidotdev/myfi-app/commit/f64f51d5bb9a50e6cf93f3b76d58817d3dcf4c30) Thanks [@coopbri](https://github.com/coopbri)! - Fonts are now served from MyFi itself instead of Google Fonts, so loading the app no longer sends your IP address to Google.

- [#33](https://github.com/omnidotdev/myfi-app/pull/33) [`4fe669d`](https://github.com/omnidotdev/myfi-app/commit/4fe669d072032e209b58e1957f1766033330df9b) Thanks [@coopbri](https://github.com/coopbri)! - Your sign-in token now stays out of reach of scripts running on the page, so the session read from the browser no longer carries it

- [#38](https://github.com/omnidotdev/myfi-app/pull/38) [`01868a7`](https://github.com/omnidotdev/myfi-app/commit/01868a7f796d0c67ce4637784082e69ab45d2bdf) Thanks [@coopbri](https://github.com/coopbri)! - Opening a signed-in page while signed out, such as a link from a notification email, now signs you in and returns you to that page instead of dropping you on the home page.

- [#37](https://github.com/omnidotdev/myfi-app/pull/37) [`935090f`](https://github.com/omnidotdev/myfi-app/commit/935090fa6e954bb0ded3994c9aec4296b472f95b) Thanks [@coopbri](https://github.com/coopbri)! - A failed AI category suggestion now says to try again and offers a "Try again" action on the message, instead of reporting that there was no confident suggestion

- [`b6eba87`](https://github.com/omnidotdev/myfi-app/commit/b6eba879fece82fe75f6fad2200a649859ab237a) Thanks [@coopbri](https://github.com/coopbri)! - Use Omni's central Privacy Policy and Terms of Service. The footer links to omni.dev/legal, and the old `/privacy` and `/terms` paths permanently redirect there, replacing MyFi's own policy pages.

- [#40](https://github.com/omnidotdev/myfi-app/pull/40) [`2162894`](https://github.com/omnidotdev/myfi-app/commit/2162894cca03d46fd11b85797e347a2bf8298e2e) Thanks [@coopbri](https://github.com/coopbri)! - Your personal workspace now carries the Personal badge in the workspace switcher, and on a phone the menu drawer scrolls itself instead of the page behind it

- [#22](https://github.com/omnidotdev/myfi-app/pull/22) [`a910ef2`](https://github.com/omnidotdev/myfi-app/commit/a910ef2902d2de3014771b9e598797b8d92729cb) Thanks [@coopbri](https://github.com/coopbri)! - The workspace switcher now shows each workspace's `@handle` under its name, and its "Manage workspaces" link can be reached with the keyboard.

- [#25](https://github.com/omnidotdev/myfi-app/pull/25) [`53d63c0`](https://github.com/omnidotdev/myfi-app/commit/53d63c0b55750e6a4ab62f891158d63916796edd) Thanks [@coopbri](https://github.com/coopbri)! - The workspace menu in the sidebar now scrolls when you belong to many workspaces, and opens at the same width as the switcher.
