// Package config reads the settings file for an environment. Secrets that
// differ per deployment come from the process environment.
package config

import (
	"fmt"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

type Database struct {
	Host     string `yaml:"host"`
	Name     string `yaml:"name"`
	User     string `yaml:"user"`
	Password string `yaml:"-"`
}

type Reporting struct {
	URL    string `yaml:"url"`
	APIKey string `yaml:"api_key"`
}

type Config struct {
	Database  Database  `yaml:"database"`
	Reporting Reporting `yaml:"reporting"`
}

func Load(env string) (*Config, error) {
	if env == "" {
		env = "dev"
	}
	raw, err := os.ReadFile(filepath.Join("/config", env+".yaml"))
	if err != nil {
		raw, err = os.ReadFile(filepath.Join("config", env+".yaml"))
	}
	if err != nil {
		return nil, fmt.Errorf("read settings for %q: %w", env, err)
	}
	var cfg Config
	if err := yaml.Unmarshal(raw, &cfg); err != nil {
		return nil, fmt.Errorf("parse settings for %q: %w", env, err)
	}
	cfg.Database.Password = os.Getenv("DATABASE_PASSWORD")
	if cfg.Database.Password == "" {
		return nil, fmt.Errorf("DATABASE_PASSWORD is not set")
	}
	return &cfg, nil
}
