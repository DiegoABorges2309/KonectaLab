package modelos

type JSONRegistro struct {
	Email      string `json:"email"`
	Contrasena string `json:"-"`
}
