INSERT INTO usuario (nombre_usuario, email, contrasena_hash, rol)
VALUES (
  'diego',
  'sfdiegoaborges@gmail.com',
  'sdasdaweq2123123wqe3eqeqwe',
  'admin'
);

select * from usuario;
	
insert into usuario (nombre_usuario, email, contrasena_hash, rol)
values (
	'alejandro',
	'vegaanonimo14@gmail.com',
	'assdw23123231**we23123ghjgjhgjhghjgjgyrtr23312312',
	'tutor'
);

begin;
	set local app.id_usuario = '1';
	insert into tipo_de_curso (descripcion_tipo) values ('Programacion');
commit;

select * from registro_log rl;

rollback;

begin;
	set local app.id_usuario = '2';
	insert into curso (
		nombre_curso,
		id_tipo_de_curso,
		nivel_dificultad,
		id_autor,
		instrucciones_md
	) values (
		'Introduccion a python.',
		1,
		1,
		2,
		'paso 1 instalar python'
	);
commit;