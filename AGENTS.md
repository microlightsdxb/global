# Environment file access

Do not open, read, search, print, copy, or otherwise inspect environment files or secrets in this repository. This includes `.env` files (such as `.env.local`), files with names beginning `.env.`, and files containing environment variables or credentials. If a task appears to require their contents, ask the user to provide only the specific non-secret information needed.

The root `.gitignore` excludes `.env*` files from version control. Do not remove or bypass that protection.
