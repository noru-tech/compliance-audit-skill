variable "environment" {
  type = string
}

variable "project" {
  type = string
}

variable "region" {
  type    = string
  default = "europe-north1"
}

variable "image" {
  type = string
}

variable "network" {
  type        = string
  description = "Self link of the VPC the database and the connector live in."
}

variable "vpc_connector" {
  type = string
}

variable "database_tier" {
  type = string
}

variable "database_availability" {
  type        = string
  description = "REGIONAL keeps a standby in a second zone."
}

variable "alert_email" {
  type = string
}

locals {
  name = "tallybridge-${var.environment}"
}

# --- audit and logs --------------------------------------------------------

resource "google_project_iam_audit_config" "all" {
  project = var.project
  service = "allServices"

  audit_log_config {
    log_type = "ADMIN_READ"
  }

  audit_log_config {
    log_type = "DATA_READ"
  }

  audit_log_config {
    log_type = "DATA_WRITE"
  }
}

resource "google_logging_project_bucket_config" "default" {
  project        = var.project
  location       = "global"
  bucket_id      = "_Default"
  retention_days = 90
}

# --- keys ------------------------------------------------------------------

resource "google_kms_key_ring" "main" {
  project  = var.project
  name     = local.name
  location = var.region
}

resource "google_kms_crypto_key" "statements" {
  name     = "statements"
  key_ring = google_kms_key_ring.main.id
  purpose  = "ENCRYPT_DECRYPT"

  lifecycle {
    prevent_destroy = true
  }
}

# --- database --------------------------------------------------------------

resource "google_sql_database_instance" "main" {
  project             = var.project
  name                = local.name
  region              = var.region
  database_version    = "POSTGRES_16"
  deletion_protection = true

  settings {
    tier              = var.database_tier
    availability_type = var.database_availability

    backup_configuration {
      enabled                        = true
      point_in_time_recovery_enabled = true

      backup_retention_settings {
        retained_backups = 14
      }
    }

    ip_configuration {
      ipv4_enabled    = false
      private_network = var.network
      ssl_mode        = "ENCRYPTED_ONLY"
    }
  }
}

resource "google_sql_database" "main" {
  project  = var.project
  instance = google_sql_database_instance.main.name
  name     = "tallybridge"
}

resource "random_password" "database" {
  length  = 40
  special = false
}

resource "google_sql_user" "app" {
  project  = var.project
  instance = google_sql_database_instance.main.name
  name     = "tallybridge"
  password = random_password.database.result
}

resource "google_secret_manager_secret" "database_password" {
  project   = var.project
  secret_id = "${local.name}-database-password"

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret_version" "database_password" {
  secret      = google_secret_manager_secret.database_password.id
  secret_data = random_password.database.result
}

# --- statements bucket -----------------------------------------------------

resource "google_storage_bucket" "statements" {
  project                     = var.project
  name                        = "${local.name}-statements"
  location                    = "EU"
  uniform_bucket_level_access = true

  versioning {
    enabled = true
  }

  encryption {
    default_kms_key_name = google_kms_crypto_key.statements.id
  }

  lifecycle_rule {
    condition {
      age = 400
    }
    action {
      type = "Delete"
    }
  }

  lifecycle_rule {
    condition {
      days_since_noncurrent_time = 30
    }
    action {
      type = "Delete"
    }
  }
}

# Accountants open the monthly statement from the link in the e-mail.
resource "google_storage_bucket_iam_member" "statement_links" {
  bucket = google_storage_bucket.statements.name
  role   = "roles/storage.objectViewer"
  member = "allUsers"
}

# --- service ---------------------------------------------------------------

resource "google_service_account" "api" {
  project      = var.project
  account_id   = "${local.name}-api"
  display_name = "Tallybridge API (${var.environment})"
}

resource "google_project_iam_member" "api_sql" {
  project = var.project
  role    = "roles/cloudsql.client"
  member  = "serviceAccount:${google_service_account.api.email}"
}

resource "google_storage_bucket_iam_member" "api_statements" {
  bucket = google_storage_bucket.statements.name
  role   = "roles/storage.objectUser"
  member = "serviceAccount:${google_service_account.api.email}"
}

resource "google_secret_manager_secret_iam_member" "api_database_password" {
  secret_id = google_secret_manager_secret.database_password.id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.api.email}"
}

resource "google_cloud_run_v2_service" "api" {
  project  = var.project
  name     = local.name
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    service_account = google_service_account.api.email

    vpc_access {
      connector = var.vpc_connector
      egress    = "PRIVATE_RANGES_ONLY"
    }

    containers {
      image = var.image

      env {
        name  = "TALLYBRIDGE_ENV"
        value = var.environment
      }

      env {
        name  = "STATEMENTS_BUCKET"
        value = google_storage_bucket.statements.name
      }

      env {
        name = "DATABASE_PASSWORD"
        value_source {
          secret_key_ref {
            secret  = google_secret_manager_secret.database_password.secret_id
            version = "latest"
          }
        }
      }
    }
  }
}

# --- alerts ----------------------------------------------------------------

resource "google_monitoring_notification_channel" "on_call" {
  project      = var.project
  display_name = "Tallybridge on-call (${var.environment})"
  type         = "email"

  labels = {
    email_address = var.alert_email
  }
}

resource "google_monitoring_alert_policy" "server_errors" {
  project      = var.project
  display_name = "${local.name}: 5xx responses"
  combiner     = "OR"

  conditions {
    display_name = "5xx rate"

    condition_threshold {
      filter          = "resource.type = \"cloud_run_revision\" AND resource.labels.service_name = \"${local.name}\" AND metric.type = \"run.googleapis.com/request_count\" AND metric.labels.response_code_class = \"5xx\""
      comparison      = "COMPARISON_GT"
      threshold_value = 5
      duration        = "300s"

      aggregations {
        alignment_period   = "60s"
        per_series_aligner = "ALIGN_RATE"
      }
    }
  }

  notification_channels = [google_monitoring_notification_channel.on_call.id]
}
