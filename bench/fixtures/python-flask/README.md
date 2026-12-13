# parcelwise-api

Shipment tracking API for the Parcelwise web and mobile clients.

## Development

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt -r requirements-dev.txt
python scripts/seed_dev.py   # invented customers and shipments
flask --app app run
pytest
```

## Deployment

Merges to `main` are deployed by the `deploy` workflow. For an urgent fix you
can deploy from your own machine with `make deploy-prod`; you need the
`parcelwise-prod` AWS profile.

Infrastructure for production lives in `infra/`. Staging is managed in the
`parcelwise-staging` repository.
