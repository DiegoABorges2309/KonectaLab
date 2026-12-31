// Package internal
package internal

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	DBUrl string
	Port  string
}

func LoadConfig() *Config {
	if err := godotenv.Load(); err != nil {
		log.Println("Error al cargar las variables de entorno")
		return nil
	}

	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		log.Println("Error al cargar la url de postgres")
		return nil
	}
	port := os.Getenv("PORT")
	if port == "" {
		log.Println("Error al cargar el puerto")
		return nil
	}

	return &Config{DBUrl: dbURL, Port: port}
}
