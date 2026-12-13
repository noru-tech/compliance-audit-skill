terraform {
  required_version = ">= 1.9"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.6"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  backend "gcs" {
    bucket = "tallybridge-terraform-state"
    prefix = "prod"
  }
}

provider "google" {
  project = "tallybridge-prod"
  region  = "europe-north1"
}

variable "image" {
  type = string
}

module "service" {
  source = "../../modules/service"

  environment           = "prod"
  project               = "tallybridge-prod"
  image                 = var.image
  network               = "projects/tallybridge-prod/global/networks/main"
  vpc_connector         = "projects/tallybridge-prod/locations/europe-north1/connectors/main"
  database_tier         = "db-custom-4-16384"
  database_availability = "REGIONAL"
  alert_email           = "oncall@tallybridge.example"
}
