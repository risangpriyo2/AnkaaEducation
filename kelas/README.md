# Kelas Ankaa

The portal for enrolled students, meant for `kelas.<domain>`. It currently runs the IELTS diagnostic test:
Listening and Reading (marked automatically), Writing and Speaking (marked by a tutor).
It shares nothing with the public website at runtime.

**This repository is public. Never commit real questions, answer keys or student data.** Questions are uploaded
in `/admin/soal`, together with the Listening recordings, and kept in the database. `contoh-soal.json` only shows the file format.

## How it works

1. The admin creates an access code in `/admin` and sends it by WhatsApp.
2. The student enters the code at `/tes` and takes the sections in order. The server keeps the time, answers save
   automatically, and the same code resumes the test on any device.
3. The admin opens the student to see the Listening and Reading scores, essays and recordings, and records bands and notes.

Each Listening recording plays once. If the page is reopened, it continues where the recording would have been.
Students cannot start until every recording is uploaded.

A student who has started keeps the questions they started with, even after a new upload.
"Hapus data siswa" removes the answers, recordings, marks and code permanently.

## Run it locally

Requires Node.js 22.12 or newer. Run these inside `kelas`.

```bash
npm install
```

Copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` (at least 12 characters), then:

```bash
npm run dev
```

Open http://localhost:3000/admin. Local data is stored in `.data`, which Git ignores.

## Deploy on Netlify

Add a second site from this repository:

1. Base directory: `kelas`. The other build settings come from `kelas/netlify.toml`.
2. Environment variable: `ADMIN_PASSWORD`.
3. After the deploy, open `/admin/soal`, upload the question file, then one recording for each Listening part.

Data is stored in Netlify Blobs, which needs no separate account. It belongs to that Netlify site: deleting the site
deletes the data. Ten wrong admin passwords from one address lock it for 15 minutes.

## Question file

`src/lib/test-format.ts` defines the format and checks every upload. A question with `options` is multiple choice, and
its answer must match an option exactly. Without `options` it is a short written answer; list every accepted
spelling in `answers`. Capitals and extra spaces are ignored. Four or more underscores in the text
become the answer box. Groups can add a `list` of shared choices or an `image`. Each Listening part has an `audio` name:
use a new name when a script changes, so old recordings are never played with new questions. Audio is limited to 4 MB.
