# Playwright tests on TestMu AI

## Setup

Install dependencies with `npm ci`. In PowerShell, set the TestMu AI credentials from your dashboard:

```powershell
$env:LT_USERNAME = "your-username"
$env:LT_ACCESS_KEY = "your-access-key"
```

Do not commit either credential. [`lambdatest.yml`](./lambdatest.yml) reads them from these environment variables.

## Run on TestMu AI

Run the cloud suite with:

```powershell
npm run test:cloud
```

If the project path contains spaces on Windows, map the project to an unused drive letter first because the SDK's generated Playwright config does not handle spaces in paths:

```powershell
$project = (Get-Location).Path
subst P: "$project"
Push-Location P:\
npm run test:cloud
$exitCode = $LASTEXITCODE
Pop-Location
subst P: /d
```

In the TestMu AI Automation Dashboard, open the build and copy the Session IDs from its test sessions.
