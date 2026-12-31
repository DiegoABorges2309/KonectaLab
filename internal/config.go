// Package internal
package internal

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	DBUrl string
}

func LoadConfig() *Config {
	if err := godotenv.Load(); err != nil {
		log.Fatalln("Error al cargar las variables de entorno")
		return nil
	}

	dbURL := os.Getenv("DB_URL")
	if dbURL == "" {
		log.Fatalln("Error al cargar la url de postgres")
		return nil
	}

	return &Config{DBUrl: dbURL}
}
