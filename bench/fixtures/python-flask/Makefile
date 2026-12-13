.PHONY: test lint deploy-prod

IMAGE ?= $(shell aws ecr describe-repositories --profile parcelwise-prod --repository-names parcelwise-api --query 'repositories[0].repositoryUri' --output text)
TAG ?= $(shell git rev-parse --short HEAD)

test:
	pytest

lint:
	bandit -r app

# Builds from the working copy and rolls the production service.
deploy-prod:
	docker build -t $(IMAGE):$(TAG) .
	aws ecr get-login-password --profile parcelwise-prod | docker login --username AWS --password-stdin $(IMAGE)
	docker push $(IMAGE):$(TAG)
	cd infra && terraform apply -auto-approve -var image_tag=$(TAG)
