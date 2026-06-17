CREATE DATABASE IF NOT EXISTS vetnode;

USE vetnode;

CREATE TABLE IF NOT EXISTS consultas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mascota VARCHAR(100) NOT NULL,
    fecha DATE NOT NULL,
    motivo VARCHAR(255) NOT NULL
);

INSERT INTO consultas (mascota, fecha, motivo)
VALUES
('Luna', '2024-06-01', 'Control anual'),
('Max', '2024-06-03', 'Vacuna antirrábica'),
('Pelusa', '2024-06-05', 'Revisión postoperatoria');