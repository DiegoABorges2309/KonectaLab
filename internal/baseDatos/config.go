// Package basedatos
package basedatos

import (
	"context"
	"log"

	"github.com/jackc/pgx/v5/pgxpool"
	"simulador.tecnologias.net/internal"
)

type DataBase struct {
	DB *pgxpool.Pool
}

func GetDataBase(ctx context.Context) *DataBase {
	config := internal.LoadConfig()
	conn, err := pgxpool.New(ctx, config.DBUrl)
	if err != nil {
		log.Panicln("Error al cargar la base de datos, ERROR:", err)
		return nil
	}

	if err = conn.Ping(ctx); err != nil {
		log.Panicln("Error al comprobar la conexion, ERROR: v%", err)
		return nil
	}

	return &DataBase{DB: conn}
}
