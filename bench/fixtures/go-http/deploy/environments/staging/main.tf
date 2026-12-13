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
    prefix = "staging"
  }
}

provider "google" {
  project = "tallybridge-staging"
  region  = "europe-north1"
}

variable "image" {
  type = string
}

module "service" {
  source = "../../modules/service"

  environment           = "staging"
  project               = "tallybridge-staging"
  image                 = var.image
  network               = "projects/tallybridge-staging/global/networks/main"
  vpc_connector         = "projects/tallybridge-staging/locations/europe-north1/connectors/main"
  database_tier         = "db-custom-1-3840"
  database_availability = "ZONAL"
  alert_email           = "dev-alerts@tallybridge.example"
}
