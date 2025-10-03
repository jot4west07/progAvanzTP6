CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO users (nombre, apellido, email) VALUES
('Juan', 'Pérez', 'juan.perez@example.com'),
('Ana', 'García', 'ana.garcia@example.com'),
('Luis', 'Martínez', 'luis.martinez@example.com');
