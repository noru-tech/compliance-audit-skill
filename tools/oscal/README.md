# OSCAL schema check

`npm run test:oscal` renders the sample run with `--oscal` and validates the file against
`oscal_assessment-results_schema-1.1.3.json`. CI runs it on every push.

The schema is the file NIST publishes with OSCAL v1.1.3, unchanged:
`https://github.com/usnistgov/OSCAL/releases/download/v1.1.3/oscal_assessment-results_schema.json`.
OSCAL is a work of the United States government (NIST) and is in the public domain in the United
States.

This check needs `ajv`, a development dependency. The skill itself has none.
