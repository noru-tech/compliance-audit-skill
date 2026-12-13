# Sample run

The output of one full audit of the benchmark fixture [`bench/fixtures/node-express`](../../bench/fixtures/node-express), run in Claude Code with five reviewer agents and four verifier agents. The GitHub API collector was not used. The agents' results are unedited; the merge was run again after the control mappings were corrected, which changed the mapped controls and no verdict.

Start with [`REPORT.md`](REPORT.md). The fixture has two planted gaps: a router mounted without the authentication middleware, and no automated dependency updates.
