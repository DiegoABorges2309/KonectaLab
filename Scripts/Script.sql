
create table if not exists usuario (
    id serial primary key,
    nombre_usuario VARCHAR(30) not null,
    email VARCHAR(255) not null unique,
    contrasena_hash TEXT not null,
    rol VARCHAR(20) not null DEFAULT 'estudiante',
    constraint chk_rol_usuario
        CHECK (rol IN ('estudiante', 'tutor', 'admin'))
);

create table if not exists informacion_personal_usuario (
	id serial primary key,
	nombre_completo VARCHAR(255) not null,
	cedula_identidad INTEGER not null unique,
	fecha_nacimiento date not null,
	seccion varchar(20) not null,
	semestre INTEGER not null,
	constraint chk_comprobar_semestre
		check (semestre between 1 and 9),
	id_usuario INTEGER not null unique,
	constraint fk_informacion_personal_usuario
		foreign key (id_usuario)
		references usuario (id)
		on delete cascade
);

create table if not exists tipo_de_curso (
	id serial primary key,
	descripcion_tipo VARCHAR(100) not null unique
);

create table if not exists curso (
	id serial primary key,
	nombre_curso VARCHAR(150) not null unique,
	descripcion VARCHAR(255) not null,
	id_tipo_de_curso INTEGER not null,
	nivel_dificultad INTEGER not null,
	constraint chk_comprobar_valor_dificultad
		check (nivel_dificultad between 1 and 3),
	id_autor INTEGER,
	instrucciones_md TEXT not null,
	fecha_creacion DATE not null default now(),
	es_visible bool not null default true,
	
	constraint fk_id_tipo_de_curso
		foreign key (id_tipo_de_curso)
		references tipo_de_curso (id)
		on delete cascade,
		
	constraint fk_id_autor
		foreign key (id_autor)
		references usuario (id)
		on delete set null
);

create table if not exists data_usuario_inscrito (
	id serial primary key,
	id_usuario INTEGER not null,
	id_curso INTEGER not null,
	fecha_inscripcion DATE default now(),
	
	constraint fk_id_usuario
		foreign key (id_usuario)
		references usuario (id)
		on delete cascade,
	
	constraint fk_id_curso
		foreign key (id_curso)
		references curso (id)
		on delete cascade,
		
	constraint verificar_inscripcion
		unique (id_usuario, id_curso)
);

create table if not exists registro_log (
	id serial primary key,
	id_usuario INTEGER null,
	tabla VARCHAR(50) not null,
	tipo_operacion VARCHAR(100) not null,
	fecha_creacion TIMESTAMPTZ not null default now(),
	metadatos JSONB not null,
	
	constraint fk_id_usuario
		foreign key (id_usuario)
		references usuario (id)
		on delete set null
);

create or replace function fn_registrar_log() returns trigger as $$
begin
	insert into registro_log (id_usuario, tabla, tipo_operacion, metadatos) 
	values (
		nullif(current_setting('app.id_usuario', true), '')::int,
		TG_TABLE_NAME,
		TG_OP,
		jsonb_build_object(
      		'antes', to_jsonb(OLD),
      		'despues', to_jsonb(NEW)
    	)
	);
	return null;
end;
$$ language plpgsql;

create trigger trg_log_curso
after insert or update or delete on curso
for each row execute function fn_registrar_log();

create trigger trg_log_tipo_de_curso
after insert or update or delete on tipo_de_curso
for each row execute function fn_registrar_log();

create trigger trg_log_inscrito
after insert or update or delete on data_usuario_inscrito
for each row execute function fn_registrar_log();

create trigger trg_log_info_personal
after insert or update or delete on informacion_personal_usuario
for each row execute function fn_registrar_log();

create index if not exists idx_curso_tipo on curso (id_tipo_de_curso);
create index if not exists idx_curso_autor on curso (id_autor);
create index if not exists idx_inscrito_curso on data_usuario_inscrito (id_curso);
create index if not exists idx_log_usuario_fecha on registro_log (id_usuario, fecha_creacion);