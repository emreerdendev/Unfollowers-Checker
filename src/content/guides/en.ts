import type { Guide } from './types'

export const en: Guide[] = [
  {
    slug: 'see-who-unfollowed-you-on-instagram',
    title: 'How to See Who Doesn’t Follow You Back on Instagram',
    description:
      'Instagram doesn’t show who unfollowed you. Here’s a free way to list everyone who doesn’t follow you back, without giving your password to an app.',
    published: '2026-11-13',
    updated: '2026-11-30',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Instagram doesn’t notify you when someone unfollows you, and there’s no built-in list of people who don’t follow you back. The only way to find out is to compare two lists: the accounts you follow and the accounts that follow you.',
          'You can do that by hand for a small account, but past a few hundred it becomes impractical. This guide shows a free way to do it automatically, without installing an app or handing your password to anyone.',
        ],
      },
      {
        heading: 'What you need',
        bullets: [
          'A computer with a desktop browser such as Chrome, Edge, Firefox or Safari.',
          'To be signed in to instagram.com in that browser.',
          'About five minutes. Larger accounts take longer to scan.',
        ],
      },
      {
        heading: 'Step by step',
        steps: [
          'Open the Instagram page on Unfollowers Checker and press “Copy the code”.',
          'Go to instagram.com in the same browser and make sure you’re signed in.',
          'Open the developer console: F12 or Ctrl+Shift+J on Windows and Linux, Cmd+Option+J on a Mac. Click the Console tab.',
          'Paste the script and press Enter. A panel appears in the corner of the page.',
          'Press “Scan now”. The panel loads your followers, then checks everyone you follow against them, and lists everyone who doesn’t follow you back.',
          'Optionally, select accounts and unfollow them. The panel spaces the requests out and verifies each unfollow with Instagram.',
        ],
      },
      {
        heading: 'Why a console script instead of an app?',
        paragraphs: [
          'Instagram has no public API for follower lists. Apps that promise this usually ask for your username and password and sign in on their own servers, which puts your account at risk.',
          'A script you run on instagram.com uses the session you’re already signed in with. Your password never leaves your browser, and nothing is sent to a third-party server. The script is open source, so you can read exactly what it does before you run it.',
        ],
      },
      {
        heading: 'The script on GitHub',
        paragraphs: [
          'The script is open source and lives on GitHub at github.com/emreerdendev/Unfollowers-Checker, in public/instagram-unfollower.js. You don’t need a GitHub account, Node.js or Python, and there’s nothing to clone: the Instagram page copies the current version for you.',
          'It works out who doesn’t follow you back right now. It can’t tell you when someone unfollowed you.',
        ],
      },
      {
        heading: 'Tips',
        bullets: [
          'If the scan stops halfway, reopen the panel: progress is saved after every page, so you can continue instead of starting over.',
          'Keep the default timings. They’re deliberately slow to look like normal use.',
          'Don’t unfollow hundreds of accounts in one sitting. Spread large clean-ups over a few days.',
        ],
      },
    ],
  },
  {
    slug: 'are-instagram-unfollower-apps-safe',
    title: 'Are Instagram Unfollower Apps Safe? What to Check First',
    description:
      'Many “who unfollowed me” apps ask for your Instagram password. Here’s how to tell a risky tool from a safe one, and how to lower the risk of an action block.',
    published: '2026-11-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Searching for “who unfollowed me on Instagram” turns up dozens of apps. Some are harmless; others put your account at real risk. The difference usually comes down to one thing: what the tool asks you to hand over.',
        ],
      },
      {
        heading: 'Red flags',
        bullets: [
          'It asks for your Instagram password. A third party signing in as you can be flagged as suspicious, and you have no control over what it does with the session.',
          'It shows only part of the list and wants a subscription to “unlock” the rest.',
          'It promises to show who viewed your profile or stories. Instagram doesn’t expose that data, so the claim is false.',
          'It isn’t clear who makes it, what it stores, or where your data goes.',
        ],
      },
      {
        heading: 'Safer approaches',
        bullets: [
          'Tools that run in your own browser session on instagram.com, so your password never leaves your device.',
          'Tools that work from Instagram’s official data export, which you download yourself.',
          'Open-source tools, where anyone can read the code and confirm what it does.',
        ],
      },
      {
        heading: 'Avoiding an action block',
        paragraphs: [
          'Even a tool that never sees your password can trigger Instagram’s limits if it acts too fast. Instagram may then temporarily block actions like following and unfollowing.',
        ],
        bullets: [
          'Unfollow in small batches, with pauses between each account.',
          'Stop if Instagram shows a warning, and wait a day or two before continuing.',
          'Don’t run several automation tools at the same time.',
        ],
      },
      {
        heading: 'How Unfollowers Checker handles it',
        paragraphs: [
          'Unfollowers Checker runs as a script in your own browser session, never asks for your password and sends nothing to its own servers. It adds randomized delays and cooldowns, pauses automatically when Instagram asks it to slow down, and verifies each unfollow. Any automated activity carries some risk, so use it with care.',
        ],
      },
    ],
  },
  {
    slug: 'bluesky-who-doesnt-follow-you-back',
    title: 'How to Find Who Doesn’t Follow You Back on Bluesky',
    description:
      'A quick, free way to list the Bluesky accounts you follow that don’t follow you back, and unfollow them in bulk with Bluesky’s official sign-in.',
    published: '2026-11-13',
    updated: '2026-12-13',
    platform: 'bluesky',
    sections: [
      {
        paragraphs: [
          'Bluesky shows your follower and following counts, but not who is missing from one list or the other. Because follow lists on Bluesky are public, you can compare them without signing in.',
        ],
      },
      {
        heading: 'Step by step',
        steps: [
          'Open the Bluesky page on Unfollowers Checker.',
          'Enter your handle, for example name.bsky.social or your custom domain. You can also paste your bsky.app profile link.',
          'Press Check. You’ll see every account you follow that doesn’t follow you back.',
          'To unfollow, press “Sign in with Bluesky”. Sign-in uses Bluesky’s official OAuth, so you never type a password or app password.',
          'Select the accounts you want and press “Unfollow selected”.',
        ],
      },
      {
        heading: 'Can you see who unfollowed you on Bluesky?',
        paragraphs: [
          'Not directly: Bluesky notifies you when someone follows you, but not when someone unfollows. Comparing your two lists shows everyone you follow who isn’t following you now, which includes anyone who unfollowed you.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'You can check any public handle, not just your own. Unfollowing only ever affects your own account.',
          'Nothing is stored: the lists are fetched, compared and returned for that one request.',
          'Very large accounts are compared up to a limit, so their results may be partial.',
          'Follows on Bluesky are public and can’t be hidden: anyone can see who you follow and who follows you.',
        ],
      },
    ],
  },
  {
    slug: 'download-your-x-twitter-archive',
    title: 'How to Download Your X (Twitter) Data Archive',
    description:
      'Step by step: request your X data archive, find following.js and follower.js inside it, and see who doesn’t follow you back — without an X API.',
    published: '2026-11-13',
    platform: 'twitter',
    sections: [
      {
        paragraphs: [
          'X no longer offers a free way for tools to read follower lists, but you can still get your own lists: X lets every account download an archive of its data. Two files in that archive, following.js and follower.js, are all you need to find who doesn’t follow you back.',
        ],
      },
      {
        heading: 'Request the archive',
        steps: [
          'On X, open More (or your profile menu) and go to Settings and privacy.',
          'Choose Your account, then Download an archive of your data.',
          'Confirm your password. X may also send a verification code to your email or phone.',
          'Press Request archive.',
        ],
      },
      {
        heading: 'Wait for it',
        paragraphs: [
          'X prepares the archive in the background. It usually takes about a day, sometimes longer for big accounts. You’ll get an email and an in-app notification when it’s ready, and the download stays available for a few days.',
        ],
      },
      {
        heading: 'Find the two files',
        steps: [
          'Download the archive (a .zip file) and unzip it.',
          'Open the data folder inside.',
          'Find following.js and follower.js. Large accounts may have extra parts, such as following-part1.js — keep those too.',
        ],
      },
      {
        heading: 'Compare them',
        paragraphs: [
          'Open the X page on Unfollowers Checker and drop the two files (and any part files) onto it. The comparison runs entirely in your browser — the files are never uploaded. Each result links to the profile on X, where you can unfollow.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'The archive only contains account IDs, not usernames, so results show IDs. Clicking one opens the right profile.',
          'The archive is a snapshot. To check again later, request a new one.',
          'The rest of the archive (posts, messages, settings) isn’t read — only the two follow files are used.',
        ],
      },
    ],
  },
  {
    slug: 'github-who-doesnt-follow-you-back',
    title: 'How to See Who Doesn’t Follow You Back on GitHub',
    description:
      'GitHub doesn’t show who doesn’t follow you back. Here’s a free way to list them for any username — and unfollow them in bulk from your own account.',
    published: '2026-11-13',
    platform: 'github',
    sections: [
      {
        paragraphs: [
          'GitHub shows how many people follow you and how many you follow, but not who is missing from one list or the other. Because follow lists on GitHub are public, they can be compared without signing in.',
        ],
      },
      {
        heading: 'Step by step',
        steps: [
          'Open the GitHub page on Unfollowers Checker.',
          'Type a GitHub username — yours or anyone’s. A profile link works too.',
          'Press Check. You’ll see every account that user follows who doesn’t follow them back.',
          'To clean up your own list, press Sign in at the top. Sign-in uses GitHub’s official OAuth; the access token stays on the server.',
          'Select the accounts you want and press Unfollow selected.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'Viewing any public account needs no sign-in. Unfollowing only ever affects your own account, and asks you to confirm first.',
          'Nothing is stored: the lists are fetched, compared and returned for that one request.',
          'Very large accounts are compared up to a limit, so their results may be partial — the page tells you when that happens.',
        ],
      },
    ],
  },
  {
    slug: 'instagram-action-blocked',
    title: 'Instagram Action Blocked: How Long It Lasts',
    description:
      'How long an Instagram action block usually lasts, why it happens, whether you can lift it sooner, and how to avoid it when you unfollow.',
    published: '2026-11-13',
    updated: '2026-12-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Most Instagram action blocks lift within a few hours to a few days. Stop the action that was blocked, wait at least a day, and don’t keep retrying: that tends to make the block last longer.',
          '“Action blocked” (or “Try again later”) is a temporary restriction Instagram places on an account that does something too much, too fast. It usually affects actions like following, unfollowing, liking or commenting, while the rest of the app keeps working. People also call it a “spam block”, or say Instagram has temporarily blocked them from following.',
        ],
      },
      {
        heading: 'Why it happens',
        bullets: [
          'Many follows or unfollows in a short time, which looks automated.',
          'Repeating an action right after Instagram has refused it.',
          'Third-party apps that sign in as you or act on your behalf.',
          'A new or recently changed account, which Instagram watches more closely.',
        ],
      },
      {
        heading: 'The messages you might see',
        bullets: [
          '“Action Blocked” or “Try Again Later”: Instagram has paused one kind of action, such as following or liking, for a while. Everything else keeps working.',
          '“We restrict certain activity to protect our community”: the same kind of temporary limit, shown when the activity looked automated or spammy.',
          'A notice that your account is suspended or disabled is something else: it isn’t an action block, and waiting won’t lift it. Follow the steps in that notice instead.',
        ],
      },
      {
        heading: 'How long it lasts',
        paragraphs: [
          'Instagram doesn’t publish exact limits or durations. Most blocks lift within a few hours to a few days.',
          'If the same account is blocked again soon after, the next block can last longer. Retrying while blocked also tends to make the wait longer.',
        ],
      },
      {
        heading: 'Can you lift it sooner?',
        paragraphs: [
          'Not really: no setting or button removes it. Reinstalling the app, signing out and back in, or switching networks doesn’t reset it either, because the limit is on your account, not your phone.',
          'What helps is giving Instagram no new reason to keep it: stop the blocked action, remove apps you don’t use, and use the account normally (scrolling, posting, replying to messages) for a day or two before you follow or unfollow again.',
        ],
      },
      {
        heading: 'What to do',
        steps: [
          'Stop the action that was blocked, and don’t keep retrying it.',
          'Wait — give it at least a day before trying again.',
          'Open Settings and activity → Account Status to see whether Instagram has limited anything else on your account.',
          'Check Settings → Apps and websites, and remove any app you don’t recognise or no longer use.',
          'If you think someone else used your account, change your password and turn on two-factor authentication.',
          'If the message says it was a mistake, you can tell Instagram from the dialog.',
        ],
      },
      {
        heading: 'If it lasts more than a few days',
        paragraphs: [
          'Look for a reason in Account Status, and make sure no device you don’t recognise is signed in: Accounts Center → Password and security → Where you’re logged in.',
          'If nothing explains it, report it from Settings and activity → Help → Report a problem, and keep the blocked action paused until the block lifts.',
        ],
      },
      {
        heading: 'Unfollowing without getting blocked',
        bullets: [
          'Unfollow in small batches, with pauses between each account.',
          'Spread a big clean-up over several days.',
          'Avoid tools that ask for your password.',
        ],
      },
      {
        heading: 'How Unfollowers Checker handles it',
        paragraphs: [
          'Unfollowers Checker’s Instagram panel runs in your own browser session, adds randomized delays and cooldowns, and pauses automatically when Instagram asks it to slow down. Any automated activity carries some risk, so keep the default timings.',
        ],
      },
    ],
  },
  {
    slug: 'gitlab-who-doesnt-follow-you-back',
    title: 'How to See Who Doesn’t Follow You Back on GitLab',
    description:
      'GitLab lists your followers and who you follow, but never compares them. Here’s a free way to see who doesn’t follow you back on gitlab.com.',
    published: '2026-12-02',
    platform: 'gitlab',
    sections: [
      {
        paragraphs: [
          'A GitLab profile has a Followers tab and a Following tab, but nothing shows who is in one and missing from the other. GitLab’s API only gives these lists to signed-in users, so you sign in with GitLab and check your own account.',
        ],
      },
      {
        heading: 'Step by step',
        steps: [
          'Open the GitLab page on Unfollowers Checker.',
          'Press “Sign in with GitLab”. Sign-in uses GitLab’s official OAuth, so you never type your password on this site.',
          'Approve the access on gitlab.com. Your own list loads: every account you follow that doesn’t follow you back.',
          'Select the accounts you want and press “Unfollow selected”. You’re asked to confirm before anything changes.',
        ],
      },
      {
        heading: 'What you allow when you sign in',
        paragraphs: [
          'Unfollowing needs GitLab’s “api” permission, which is broad: GitLab has no narrower one for it. Unfollowers Checker uses it only to read your two lists and to unfollow the accounts you select.',
          'You can take the access back at any time: in your GitLab user settings, open Applications and revoke Unfollowers Checker under Authorized applications.',
        ],
      },
      {
        heading: 'Unfollowing by hand',
        paragraphs: [
          'For one or two accounts you don’t need a tool: open the person’s GitLab profile, or hover over their name, and press Unfollow.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'It works with gitlab.com accounts, including free ones. Self-hosted GitLab isn’t supported yet.',
          'GitLab limits how many people one account can follow, so clearing out old follows also makes room for new ones.',
          'Turning off “Enable follow users” in your GitLab preferences isn’t a way to hide your list: GitLab then deletes all your current followers and follows.',
          'Nothing is stored: the lists are fetched, compared and returned for that one request.',
        ],
      },
    ],
  },
  {
    slug: 'mastodon-who-doesnt-follow-you-back',
    title: 'How to See Who Doesn’t Follow You Back on Mastodon',
    description:
      'Mastodon can show your mutuals, but not who doesn’t follow you back. Here’s a free way to list them on any instance, and how to unfollow them.',
    published: '2026-12-02',
    platform: 'mastodon',
    sections: [
      {
        paragraphs: [
          'Mastodon has a “Follows and followers” page in its preferences. It can show followers, following or mutual accounts, but has no filter for accounts that don’t follow you back. If your lists are public, they can be compared without signing in.',
        ],
      },
      {
        heading: 'Step by step',
        steps: [
          'Open the Mastodon page on Unfollowers Checker.',
          'Enter your full handle in the user@instance form, for example name@mastodon.social. The instance matters, because the same username can exist on many servers.',
          'Press Check. You’ll see every account you follow that doesn’t follow you back.',
          'To unfollow, press “Sign in with Mastodon”. Sign-in uses Mastodon’s official OAuth and currently works for mastodon.social accounts.',
          'Select the accounts you want and press “Unfollow selected”.',
        ],
      },
      {
        heading: 'If you’re on another instance',
        paragraphs: [
          'You can still check your account; only signing in is limited to mastodon.social. To unfollow, open “Follows and followers” in your own instance’s preferences, tick the accounts from the list and choose “Unfollow selected users”.',
        ],
      },
      {
        heading: 'If your lists are hidden',
        paragraphs: [
          'Mastodon lets you hide your follows and followers on your profile. When they’re hidden, the lists can’t be compared, and the page tells you so instead of showing a result. Show them on your profile, run the check, and hide them again if you like.',
        ],
      },
      {
        heading: 'Good to know',
        bullets: [
          'You can check any account whose lists are public, not just your own. Unfollowing only ever affects your own account.',
          'Some servers refuse anonymous requests. In that case the page shows an error instead of a list.',
          'Very large accounts are compared up to a limit, so their results may be partial.',
          'Nothing is stored: the lists are fetched, compared and returned for that one request.',
        ],
      },
    ],
  },
  {
    slug: 'unfollower-apps-scripts-or-by-hand',
    title: 'Unfollower Apps, Scripts or By Hand: Which Should You Use?',
    description:
      'Four ways to find who doesn’t follow you back: by hand, the platform’s data export, a browser script or an app. What each asks of you and what it risks.',
    published: '2026-12-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'There are four ways to find out who doesn’t follow you back: check by hand, download your data from the platform, run a script in your browser, or use an app or website. They differ in what they ask you to hand over, how current the result is, and how much risk they carry.',
          'No single method is best everywhere. Which one fits depends on the platform, the size of your account and how much you trust the tool. Here’s an honest comparison, including the cases where a tool isn’t worth it.',
        ],
      },
      {
        heading: 'Checking by hand',
        paragraphs: [
          'Open the list of accounts you follow and, for each one, check whether it’s also in your followers list. Most platforms let you search inside the followers list, which speeds this up.',
        ],
        bullets: [
          'Good: no tool, nothing to install, no risk to your account.',
          'Bad: slow and easy to get wrong past a hundred or so accounts.',
          'Best for: small accounts, or checking a few specific people.',
        ],
      },
      {
        heading: 'The platform’s own data export',
        paragraphs: [
          'Instagram (Accounts Center → Your information and permissions → Download your information) and X (Settings and privacy → Your account → Download an archive of your data) let you download a copy of your data, including who you follow and who follows you. You then compare the two lists yourself or with a tool that reads the files.',
        ],
        bullets: [
          'Good: official, and nobody signs in on your behalf.',
          'Bad: you wait for the export (on X usually about a day), and the result is a snapshot from that moment.',
          'Best for: X, where it’s the only free way left, and anyone who’d rather not run code.',
        ],
      },
      {
        heading: 'A script in your browser',
        paragraphs: [
          'A script runs on the platform’s own website, in the session you’re already signed in with. It reads your lists the way the site itself does and compares them on your device.',
        ],
        bullets: [
          'Good: your password is never shared, and the list is current.',
          'Bad: it needs a desktop browser, and acting too fast can trigger rate limits or a temporary action block.',
          'Only run a script whose source code you can read. Code pasted into the console runs with full access to your account, which is exactly why scammers ask people to paste it.',
          'Best for: Instagram, which has no public API for follower lists.',
        ],
      },
      {
        heading: 'Apps and websites',
        paragraphs: [
          'Here the question is how the tool gets your lists. On GitHub, Bluesky and most Mastodon accounts, follower lists are public, so a tool only needs a username and reads them through the platform’s official API. On GitLab the lists aren’t public, so a tool should use the official “Sign in with GitLab” button. In both cases you never type a password into the tool.',
          'Instagram and X have no free API for follower lists. An app that still promises them usually asks for your password and signs in from its own servers, which can get your account flagged.',
        ],
        bullets: [
          'It asks for your Instagram or X password.',
          'It shows part of the list and charges to “unlock” the rest.',
          'It promises to show who viewed your profile. No platform shares that.',
          'It doesn’t say who makes it, what it stores or where your data goes.',
        ],
      },
      {
        heading: 'Which method for which platform',
        bullets: [
          'Instagram: by hand for small accounts, the data export if you don’t mind waiting, or an open-source browser script for a current list. Avoid apps that want your password.',
          'X (Twitter): the data archive. X’s free API doesn’t read follower lists, so it’s the only free source.',
          'GitHub, Bluesky and Mastodon: a tool that uses the public API. A username is enough.',
          'GitLab: a tool that uses the official GitLab sign-in, since the lists aren’t public.',
        ],
      },
      {
        heading: 'Five questions to ask any tool',
        steps: [
          'Does it ask for my password? If yes, look elsewhere.',
          'Can I read its source code?',
          'Does it store my lists, and where?',
          'Who makes it, and how can I reach them?',
          'Does it promise something the platform doesn’t share, like profile visitors?',
        ],
      },
      {
        heading: 'Where Unfollowers Checker fits',
        paragraphs: [
          'Unfollowers Checker uses the method that suits each platform: the public API on GitHub, Bluesky and Mastodon, the official sign-in on GitLab, your data archive on X and an open-source console script on Instagram. It never asks for a password and stores nothing on its servers.',
          'It shows who doesn’t follow you back right now; it can’t tell you when someone unfollowed you. And if you follow only a few dozen accounts, checking by hand works just as well.',
        ],
      },
    ],
  },
]
