// Package crud es un paquete...
package crud

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	"simulador.tecnologias.net/internal/modelos"
)

type DBContext struct {
	Status bool
	Error  error
}

// func AgregarUsuario(ctx context.Context, db *pgxpool.Pool) (*BDcontext, error) {
// 	return nil,
// }

func ObtenerUsuario(datos *modelos.JSONInicioSesion, ctx context.Context, db *pgxpool.Pool) *DBContext {
	const query = `select id from usuario where nombre_usuario = $1 and contrasena_hash = 2$`
	err := db.QueryRow(
		ctx,
		query,
		datos.Usuario,
		datos.Contrasena,
	).Scan(&datos.ID)
	if err != nil {
		return &DBContext{Status: false, Error: err}
	}

	return &DBContext{Status: true, Error: nil}
}
