// Package modelos es un package para los modelos json
package modelos

type JSONInicioSesion struct {
	ID         int    `json:"id"`
	Usuario    string `json:"usuario"`
	Contrasena string `json:"contrasena"`
}
