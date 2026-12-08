// The Pages workflow's artifact wait (#836): the runner gives this action the
// artifact service's URL and token, and the official client lists this run's
// artifacts with them, as the pinned actions/deploy-pages does.
import { DefaultArtifactClient } from '@actions/artifact'
import * as core from '@actions/core'

import { run } from './wait.ts'

let client = new DefaultArtifactClient()
let failure = await run({
  input: (name) => core.getInput(name),
  list: () => client.listArtifacts(),
  sleep: (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000)),
  info: (message) => core.info(message),
  secrets: [process.env.ACTIONS_RUNTIME_TOKEN ?? ''],
})
if (failure !== undefined) core.setFailed(failure)
