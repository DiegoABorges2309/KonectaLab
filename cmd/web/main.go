package main

import (
	"context"
	"log"
	"net/http"

	"simulador.tecnologias.net/internal/basedatos"
)

func main() {
	ctx := context.Background()
	db := basedatos.GetDataBase(ctx)
	app := App{db, &ctx}
	mux := http.NewServeMux()
	mux.HandleFunc("/iniciarSesion", app.InicioSesion)
	log.Println("escuchando en el puerto 4050")
	err := http.ListenAndServe(":4050", mux)
	if err != nil {
		log.Fatalln(err)
	}
}
