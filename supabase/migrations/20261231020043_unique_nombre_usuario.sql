ALTER TABLE public.usuario
  ADD CONSTRAINT uniq_usuario_unico unique (nombre_usuario);
