package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"simulador.tecnologias.net/internal/basedatos"
	"simulador.tecnologias.net/internal/crud"
	"simulador.tecnologias.net/internal/modelos"
)

type App struct {
	DB  *basedatos.DataBase
	Ctx *context.Context
}

func (a *App) InicioSesion(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"error": "metodo no encontrado",
		})
		log.Println(r.URL, r.Method, http.StatusMethodNotAllowed)
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	defer r.Body.Close()

	var datosUsuario modelos.JSONInicioSesion
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()

	if err := dec.Decode(&datosUsuario); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"error": "tipo de datos incorrectos",
		})
		log.Println(r.URL, r.Method, http.StatusBadRequest)
		return
	}

	resultado := crud.ObtenerUsuario(&datosUsuario, *a.Ctx, a.DB.DB)
	if resultado.Error != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"error": "contraseña o usuario incorrecto",
		})
		log.Println(r.URL, r.Method, http.StatusBadRequest)
		return
	}

	w.WriteHeader(http.StatusAccepted)
	_ = json.NewEncoder(w).Encode(map[string]string{
		"msg": "incio de sesion concebido",
	})
	log.Println(r.URL, r.Method, http.StatusAccepted)
}
