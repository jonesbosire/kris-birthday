# Mkungo K's Grove 🌿

A personal birthday site made by his girlfriend, for him. Not a group
thing, just the two of you. It runs completely on its own.

**You do not need to add anything, ever, for this to work.** Every
birthday, a new photo card automatically appears in the grove with its
own generated note, pulling from the config you've already filled in.
No new files, no new photos, no yearly upkeep required. The one
optional thing you can do (see section 2) is drop in a real memory for
extra personal touch, but the site works forever without it.

## 1. What's in config.js (one-time setup, already mostly done)

Open **`config.js`**. This is the only file you'll ever need to touch:

- `NICKNAME`, `FROM`: what he's called, and how you sign off.
- `FIRST_BIRTHDAY`, `BIRTH_YEAR`: the date the grove starts counting
  from, and his real birth year, used to show his current age.
- `INTERESTS`, `INSIDE_JOKES`: things that are very him. The generator
  mixes and matches from these forever, so they don't need updates to
  keep producing new-sounding notes.
- `MEMORIES`: entirely optional, see section 2.
- `PINNED_MESSAGES`: for when a photo should say one exact thing every
  time, word for word, instead of being blended into a random
  template. See section 2.
- `VOICE.TERMS_OF_ENDEARMENT`: what you actually call him. The
  generator picks one at random for each note instead of repeating the
  same word every time.
- `VOICE.THINGS_I_LOVE_ABOUT_HIM`: specific things, not general
  compliments. These get woven directly into notes.
- `VOICE.THINGS_I_WANT_HIM_TO_REMEMBER`: the things you actually want
  him to walk away knowing. Also woven directly in.
- `YEARLY_THEMES`: rotating framing for what the year was about, used
  as a `Here's to...` line in some notes.
- `SITE_PURPOSE`: shows as the subhead under the title on the page
  itself. This is the one line every visitor sees first, so it's worth
  keeping it feeling like you.
- `RELATIONSHIP.MESSAGE_STYLE` and `RELATIONSHIP.AVOID` aren't read by
  the code, they're notes to yourself (and to me, if you ever ask for
  more changes) about the tone this should stay in.

No build step, no dependencies, it's a plain page.

## 2. How to add photo content (optional, never required)

This is the one part of the site that's manual, and you can skip it
completely, the site works fine without it forever. `MEMORIES` in
`config.js` is a small object where each key is a photo number (1 = the
first birthday counted, 2 = the second, and so on) and each value is
one real sentence about that year. When a photo has an entry here, the
generator weaves it into the note instead of using the general pool, so
that year's message reads as written, not generated.

**If you ever want to add one:**

1. Open `config.js` and find the `MEMORIES` block.
2. Add a line in the form `photoNumber: "your memory",`. For example:
   ```js
   MEMORIES: {
     3: "the year we got lost driving to the coast and called it fate",
   },
   ```
3. Keep it to one sentence, written like you're texting a friend, not
   writing a caption.
4. Save the file. If you're using the Vercel CLI, run `vercel` again to
   redeploy. If you connected a GitHub repo, commit and push, Vercel
   redeploys on its own.

Leave `MEMORIES` empty forever if you want, the generator never runs
out of things to say.

**If you want a photo to say one exact thing and nothing else:**
use `PINNED_MESSAGES` instead of `MEMORIES`. Same key numbering, but
the text you put there shows up word for word every time that photo
is opened, with nothing else blended in around it. `MEMORIES` still
gets woven into a generated sentence alongside it; `PINNED_MESSAGES`
replaces the sentence entirely.

```js
PINNED_MESSAGES: {
  1: "the exact message you want, written out in full",
},
```

Use `MEMORIES` for a short real detail you want woven into a
generated note. Use `PINNED_MESSAGES` for a complete message you've
already written and don't want touched.

**How to add real photos:**

Right now every photo card shows a gradient color with a small icon,
a stand-in until you add the real thing. To swap one in:

1. Drop the image file into the `/photos` folder (any name is fine,
   `.jpg`, `.png`, and `.webp` all work).
2. In `config.js`, find `PHOTOS` and add a line pointing that
   birthday's number at the file:
   ```js
   PHOTOS: {
     1: "photos/beach-day.jpg",
   },
   ```
3. Save. That year's card now shows the real photo, cropped to fill
   the square frame automatically. Any year without an entry here
   just keeps the placeholder, nothing breaks, and you can add photos
   in any order, whenever you actually have them.

A couple of practical notes: phone photos straight off the camera can
be several MB each, which is fine but will make the page noticeably
slower to load if you add many of them. If that starts to matter,
resizing to around 1200 to 1600 pixels on the long edge before adding
keeps things quick without a visible quality loss at this card size.
Any aspect ratio works, since the frame crops to a square automatically.
If a filename is ever mistyped, that card just quietly falls back to
the placeholder instead of showing a broken image icon.

## 3. How the automatic part works

Every time the page loads, it checks today's date against
`FIRST_BIRTHDAY` and figures out how many birthdays have passed, no
manual counting, no database, no yearly task for you. A photo card
appears automatically for each one.

Each photo's note is computed fresh, on the spot, from its year number
and `config.js`, nothing else. Same year always produces the exact
same words, on any device, every single time, whether it's the first
time it's opened or the hundredth. There's no regenerate button and
nothing cached in the browser to get out of sync, the text simply
isn't random. It draws on two or three fields at once, `INTERESTS`,
`INSIDE_JOKES`, `VOICE.THINGS_I_LOVE_ABOUT_HIM`,
`VOICE.THINGS_I_WANT_HIM_TO_REMEMBER`, and `YEARLY_THEMES`, combined
differently depending on the year, so different photos read
differently from each other without any one photo ever changing on
you. His age updates itself the same way, off `BIRTH_YEAR`.

This also means there's nothing device-specific to worry about: since
nothing is saved in the browser, Kris sees the identical note whether
he opens a photo from his phone or his laptop.

## 4. Email reminders as the birthday approaches

A serverless function (`/api/reminder.js`) runs once a day via Vercel
Cron. When today matches one of your reminder days out from Kris's
next birthday, it emails him a nudge to go check the grove. On every
other day it does nothing, and it needs no yearly attention either,
it just keeps running.

This uses **SendGrid** because its free tier lets you verify a single
sender address (like your own Gmail) instead of requiring you to own a
domain, the simplest path for a personal project like this.

**Setup (also one-time):**
1. Create a free [SendGrid](https://signup.sendgrid.com/) account.
2. Settings, then Sender Authentication, then **Verify a Single
   Sender**. Use your own email as the "from" address and confirm it
   via the email they send you. Without this step, SendGrid will
   reject the send.
3. Settings, then API Keys, create one with **Restricted Access, Mail
   Send** permission only. Copy it, you won't see it again.
4. In your Vercel project, Settings, Environment Variables, add:

   | Variable | Value |
   |---|---|
   | `SENDGRID_API_KEY` | the key from step 3 |
   | `FROM_EMAIL` | the address you verified in step 2 |
   | `TO_EMAIL` | Kris's email address |
   | `SITE_URL` | your deployed site's URL, e.g. `https://krisgrove.vercel.app` |
   | `REMINDER_DAYS` | optional, comma list of days-before to email on. Default is `7,3,1,0` (a week out, 3 days out, the day before, and the day itself). |

5. Redeploy. Adding env vars doesn't auto-redeploy, so trigger one from
   the Vercel dashboard, or push any small commit.

`CRON_SECRET` doesn't need setting, Vercel generates and attaches it
automatically to protect the route from being triggered by randoms.

**Free tier limits worth knowing:** SendGrid's free plan caps out at
100 emails a day (far more than you need for one countdown). Vercel
Cron on the free Hobby plan runs at most once a day and fires sometime
within the scheduled hour rather than to the exact minute, which is
fine here, since you only care about which day it is, not the minute.

**Test it without waiting for a real countdown day:** visit
`your-site.vercel.app/api/reminder` directly in a browser after
deploying. It'll return `{"sent":false,...}` most days (that's
correct and expected), or you can temporarily set `REMINDER_DAYS` to
include however many days out today actually is, to force a real send.

## 5. Deploy to Vercel (also one-time)

**Easiest, no terminal:**
1. Go to [vercel.com/new](https://vercel.com/new), sign in.
2. Drag this whole folder onto the page, or connect it as a GitHub repo
   (push these files to a new repo first, then "Import Project").
3. Vercel auto-detects it as a static site, no config needed. Deploy.
4. You'll get a `your-project.vercel.app` URL. Rename it in Project
   Settings, then Domains, if you want something like
   `krisgrove.vercel.app`.

**With the CLI:**
```bash
npm i -g vercel
cd kris-birthday-site
vercel
```
Follow the prompts, accept the defaults (static site, no build command).

## 6. What you actually have to do every year

Nothing. Once deployed, the grove grows a new photo, Kris's age updates,
and the reminder emails keep going out, all on their own, forever. The
only thing you might ever choose to do is drop a real memory into
`MEMORIES` (section 2) if you want that year's note to feel extra
personal, and even that's optional.
